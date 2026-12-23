import { db } from '../prisma/db.js';
import countries from 'i18n-iso-countries';

import ApiError from '../utils/apiError.utils.js';
import { getFiveSimCatalogue } from '../integrations/fiveSim/fiveSim.catalogue.js';

const SUPPLIER_SLUG = 'five-sim';
const SUPPLIER_NAME = '5SIM';
const SUPPLIER_CURRENCY = 'USD';

const BATCH_SIZE = 500;

// Split large arrays into smaller database batches.
const chunkArray = (items, size = BATCH_SIZE) => {
    const chunks = [];

    for (let i = 0; i < items.length; i += size) {
        chunks.push(items.slice(i, i + size));
    }

    return chunks;
};

// Convert a service slug into a readable service name.
const formatServiceName = (slug) => {
    return slug
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase());
};

// Convert ISO alpha-2 country codes into alpha-3 codes.
const getAlpha3Code = (alpha2) => {
    if (typeof alpha2 !== 'string' || !/^[A-Z]{2}$/i.test(alpha2)) {
        return undefined;
    }

    return countries.alpha2ToAlpha3(alpha2.toUpperCase());
};

// Generate a flag from a valid ISO alpha-2 country code.
const getCountryFlag = (alpha2) => {
    if (!/^[A-Z]{2}$/.test(alpha2)) {
        return null;
    }

    return String.fromCodePoint(
        ...[...alpha2].map(
            (char) => 127397 + char.charCodeAt(0)
        )
    );
};

// Insert records in batches and return the number inserted.
// createAndCount returns a number, not an object.
const createInBatches = async (Model, records, conflictOn) => {
    let createdCount = 0;

    for (const batch of chunkArray(records)) {
        createdCount += await Model.createAndCount(batch, {
            onConflict: 'skip',
            conflictOn,
        });
    }

    return createdCount;
};

// Update only the supplier offers whose values have changed.
// These writes are awaited sequentially because transaction ORM writes
// share one transaction connection.
const updateChangedOffers = async (Model, updates) => {
    let updatedCount = 0;

    for (const update of updates) {
        const result = await Model
            .where({ id: update.id })
            .update({
                supplierPrice: update.supplierPrice,
                isAvailable: update.isAvailable,
            });

        if (result) {
            updatedCount++;
        }
    }

    return updatedCount;
};

// Validate and convert a supplier price into USD cents.
const convertPriceToCents = (value) => {
    if (
        (typeof value !== 'number' && typeof value !== 'string') ||
        String(value).trim() === ''
    ) {
        return null;
    }

    const price = Number(value);

    if (!Number.isFinite(price) || price < 0) {
        return null;
    }

    const cents = Math.round(price * 100);

    if (!Number.isSafeInteger(cents)) {
        return null;
    }

    return cents;
};

// Validate supplier quantity.
const validateQuantity = (value) => {
    if (
        (typeof value !== 'number' && typeof value !== 'string') ||
        String(value).trim() === ''
    ) {
        return null;
    }

    const quantity = Number(value);

    if (!Number.isSafeInteger(quantity) || quantity < 0) {
        return null;
    }

    return quantity;
};

// Synchronize the 5SIM catalogue with Numly.
export const syncFiveSimCatalogue = async () => {
    try {
        // 1. Retrieve the latest catalogue from 5SIM.
        let catalogueResult;

        try {
            catalogueResult = await getFiveSimCatalogue();
        } catch (error) {
            console.error('5SIM catalogue request failed:', error);

            throw new ApiError(
                502,
                'Unable to retrieve the catalogue from 5SIM.'
            );
        }

        const {
            catalogue,
            successfulCountries,
            skippedCountries,
        } = catalogueResult;

        if (
            !Array.isArray(catalogue) ||
            !Array.isArray(successfulCountries) ||
            !Array.isArray(skippedCountries) ||
            catalogue.length === 0
        ) {
            throw new ApiError(
                502,
                '5SIM returned an empty or invalid catalogue.'
            );
        }

        // 2. Build the country catalogue.
        const countryMap = new Map();

        for (const item of successfulCountries) {
            const alpha2 = item.countryCode?.toUpperCase();
            const alpha3 = alpha2 ? getAlpha3Code(alpha2) : undefined;

            if (!alpha3 || !item.countryName) {
                continue;
            }

            if (!countryMap.has(alpha3)) {
                countryMap.set(alpha3, {
                    name: item.countryName,
                    code: alpha2,
                    isoCode: alpha3,
                    slug: item.country,
                    dialCode: item.dialCode || null,
                    flag: getCountryFlag(alpha2),
                    isActive: true,
                });
            }
        }

        // 3. Build unique services and supplier offers.
        const serviceMap = new Map();
        const offerMap = new Map();

        let invalidOffers = 0;

        for (const item of catalogue) {
            // Only activation products belong to virtual-number services.
            if (
                typeof item.service !== 'string' ||
                !item.service.trim() ||
                typeof item.category !== 'string' ||
                item.category.toLowerCase() !== 'activation'
            ) {
                invalidOffers++;
                continue;
            }

            const alpha2 = item.countryCode?.toUpperCase();
            const alpha3 = alpha2 ? getAlpha3Code(alpha2) : undefined;

            const supplierPrice = convertPriceToCents(item.price);
            const quantity = validateQuantity(item.quantity);

            if (
                !alpha3 ||
                supplierPrice === null ||
                quantity === null ||
                !countryMap.has(alpha3)
            ) {
                invalidOffers++;
                continue;
            }

            const serviceSlug = item.service.trim();

            if (!serviceMap.has(serviceSlug)) {
                serviceMap.set(serviceSlug, {
                    name: formatServiceName(serviceSlug),
                    slug: serviceSlug,
                    type: 'VIRTUAL_NUMBER',
                    isActive: true,
                });
            }

            // Each supplier offer is uniquely identified by service and country.
            const offerKey = `${serviceSlug}:${alpha3}`;

            offerMap.set(offerKey, {
                serviceSlug,
                countryIsoCode: alpha3,
                externalServiceId: serviceSlug,
                supplierPrice,
                isAvailable: quantity > 0,
            });
        }

        if (offerMap.size === 0) {
            throw new ApiError(
                502,
                '5SIM did not return any valid virtual-number offers.'
            );
        }

        // 4. Perform database synchronization in one transaction.
        const syncResult = await db.transaction(async (tx) => {
            // All database operations inside this callback must use tx.
            const Supplier = tx.orm.public.Supplier;
            const Service = tx.orm.public.Service;
            const Country = tx.orm.public.Country;
            const ServiceCountry = tx.orm.public.ServiceCountry;
            const SupplierService = tx.orm.public.SupplierService;

            // Find or create the 5SIM supplier.
            let supplier = await Supplier
                .where({ slug: SUPPLIER_SLUG })
                .first();

            if (!supplier) {
                supplier = await Supplier.create({
                    name: SUPPLIER_NAME,
                    slug: SUPPLIER_SLUG,
                    apiBaseUrl: process.env.FIVESIM_BASE_URL || 'https://5sim.net/v1',
                    currency: SUPPLIER_CURRENCY,
                    status: 'ACTIVE',
                });
            }

            // Supplier prices must be stored in the supplier's configured currency.
            if (supplier.currency !== SUPPLIER_CURRENCY) {
                throw new ApiError(
                    409,
                    '5SIM supplier currency must be USD. Check the supplier configuration.'
                );
            }

            // 5. Find and create missing countries.
            const existingCountries = await Country
                .where({})
                .all();

            const existingCountryMap = new Map(
                existingCountries.map((country) => [country.isoCode, country])
            );

            const existingCountryCodes = new Set(
                existingCountries.map((country) => country.isoCode)
            );


            const missingCountries = [...countryMap.values()].filter(
                (country) => !existingCountryCodes.has(country.isoCode)
            );

            const createdCountries = await createInBatches(
                Country,
                missingCountries,
                ['isoCode']
            );

            for (const [isoCode, countryData] of countryMap) {
                const existingCountry = existingCountryMap.get(isoCode);

                if (
                    existingCountry &&
                    countryData.slug &&
                    existingCountry.slug !== countryData.slug
                ) {
                    await Country
                        .where({ id: existingCountry.id })
                        .update({ slug: countryData.slug });
                }
            }

            // Reload countries to get IDs for new and existing records.
            const allCountries = await Country
                .where({})
                .all();

            const countryIdMap = new Map(
                allCountries.map((country) => [
                    country.isoCode,
                    country.id,
                ])
            );

            // 6. Find and create missing services.
            const existingServices = await Service
                .where({})
                .all();

            const existingServiceMap = new Map(
                existingServices.map((service) => [
                    service.slug,
                    service,
                ])
            );

            const missingServices = [...serviceMap.values()].filter(
                (service) => !existingServiceMap.has(service.slug)
            );

            const createdServices = await createInBatches(
                Service,
                missingServices,
                ['slug']
            );

            // Reload services to get IDs.
            const allServices = await Service
                .where({})
                .all();

            const serviceIdMap = new Map(
                allServices.map((service) => [
                    service.slug,
                    service,
                ])
            );

            // 7. Load existing service-country combinations.
            const existingServiceCountries = await ServiceCountry
                .where({})
                .all();

            const serviceCountrySet = new Set(
                existingServiceCountries.map(
                    (item) => `${item.serviceId}:${item.countryId}`
                )
            );

            // 8. Load existing offers for this supplier.
            const existingSupplierOffers = await SupplierService
                .where({ supplierId: supplier.id })
                .all();

            const supplierOfferMap = new Map(
                existingSupplierOffers.map((offer) => [
                    `${offer.serviceId}:${offer.countryId}`,
                    offer,
                ])
            );

            const serviceCountryRecords = [];
            const supplierServiceRecords = [];
            const existingOffersToUpdate = [];

            let incompatibleServices = 0;

            // 9. Match each supplier offer to Numly's catalogue.
            for (const offer of offerMap.values()) {
                const service = serviceIdMap.get(offer.serviceSlug);
                const countryId = countryIdMap.get(offer.countryIsoCode);

                if (!service || !countryId) {
                    invalidOffers++;
                    continue;
                }

                // Do not map virtual-number offers to TEMP_EMAIL services.
                if (service.type !== 'VIRTUAL_NUMBER') {
                    incompatibleServices++;
                    continue;
                }

                const serviceCountryKey = `${service.id}:${countryId}`;

                // Create missing service-country combinations.
                if (!serviceCountrySet.has(serviceCountryKey)) {
                    serviceCountryRecords.push({
                        serviceId: service.id,
                        countryId,
                        isActive: true,
                    });

                    serviceCountrySet.add(serviceCountryKey);
                }

                const existingOffer = supplierOfferMap.get(serviceCountryKey);

                if (existingOffer) {
                    // Update only when supplier price or availability changes.
                    if (
                        existingOffer.supplierPrice !== offer.supplierPrice ||
                        existingOffer.isAvailable !== offer.isAvailable
                    ) {
                        existingOffersToUpdate.push({
                            id: existingOffer.id,
                            supplierPrice: offer.supplierPrice,
                            isAvailable: offer.isAvailable,
                        });
                    }

                    continue;
                }

                // Prepare new supplier-specific offers.
                supplierServiceRecords.push({
                    supplierId: supplier.id,
                    serviceId: service.id,
                    countryId,
                    externalServiceId: offer.externalServiceId,
                    supplierPrice: offer.supplierPrice,
                    isAvailable: offer.isAvailable,
                    priority: 1,
                });
            }

            // 10. Insert missing service-country combinations.
            const createdServiceCountries = await createInBatches(
                ServiceCountry,
                serviceCountryRecords,
                ['serviceId', 'countryId']
            );

            // 11. Insert missing supplier offers.
            const createdSupplierOffers = await createInBatches(
                SupplierService,
                supplierServiceRecords,
                ['supplierId', 'serviceId', 'countryId']
            );

            // 12. Update existing supplier offers.
            const updatedSupplierOffers = await updateChangedOffers(
                SupplierService,
                existingOffersToUpdate
            );

            // Return a summary only after all writes have succeeded.
            return {
                supplier: supplier.name,
                totalCatalogueEntries: catalogue.length,
                uniqueServices: serviceMap.size,
                uniqueCountries: countryMap.size,
                createdCountries,
                createdServices,
                createdServiceCountries,
                createdSupplierOffers,
                updatedSupplierOffers,
                successfulCountries: successfulCountries.length,
                skippedCountries,
                incompatibleServices,
                invalidOffers,
            };
        });

        return syncResult;

    } catch (error) {
        // Preserve application errors and their intended HTTP status codes.
        if (error instanceof ApiError) {
            throw error;
        }

        // Keep the original error in server logs for debugging.
        console.error('5SIM synchronization failed:', error);

        throw new ApiError(
            500,
            'Failed to synchronize the 5SIM catalogue.'
        );
    }
};
