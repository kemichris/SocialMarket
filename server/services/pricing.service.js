import {
    PricingRule,
    PriceHistory,
    Service,
    Country,
    ServiceCountry,
    SupplierService,
    Supplier,
    ExchangeRate,
} from '../prisma/model.js';

import { db } from '../prisma/db.js';

import { getFiveSimProducts } from '../integrations/fiveSim/fiveSim.catalogue.js';

import ApiError from '../utils/apiError.utils.js';

import {
    nairaToKobo,
    koboToNaira,
    centsToUsd,
    usdToCents
} from '../utils/money.utils.js';

import {
    calculateSellingPrice,
} from '../utils/pricing.utils.js';

// Get the single global pricing rule.
const getGlobalPricingRule = async () => {
    const pricingRule = await PricingRule
        .where({})
        .first();

    if (!pricingRule) {
        throw new ApiError(404, 'Global pricing rule not found');
    }

    return pricingRule;
};

// Find the cheapest available supplier offer for a service and country.
const getBestSupplierOffer = async (serviceId, countryId) => {
    const offers = await SupplierService
        .where({
            serviceId,
            countryId,
            isAvailable: true,
        })
        .all();

    const eligibleOffers = [];

    for (const offer of offers) {
        const supplier = await Supplier
            .where({ id: offer.supplierId })
            .first();

        if (supplier && supplier.status === 'ACTIVE') {
            eligibleOffers.push({
                ...offer,
                supplier,
            });
        }
    }

    if (eligibleOffers.length === 0) {
        throw new ApiError(404, 'No available supplier offer found');
    }

    eligibleOffers.sort((a, b) => {
        if (a.supplierPrice !== b.supplierPrice) {
            return a.supplierPrice - b.supplierPrice;
        }

        return a.priority - b.priority;
    });

    return eligibleOffers[0];
};

// Get the latest stored USD/NGN exchange rate.
const getCurrentExchangeRate = async () => {
    const exchangeRate = await ExchangeRate
        .where({
            base: 'USD',
            quote: 'NGN',
        })
        .orderBy((rate) => rate.rateDate.desc())
        .first();

    if (!exchangeRate) {
        throw new ApiError(404, 'No USD/NGN exchange rate available');
    }

    return exchangeRate;
};

// Create global pricing rule.
export const createPricingRule = async (data) => {
    // Check whether the global pricing rule already exists.
    const existingRule = await PricingRule
        .where({ scope: 'GLOBAL' })
        .first();

    if (existingRule) {
        throw new ApiError(
            409,
            'Global pricing rule already exists'
        );
    }

    // Convert frontend naira input to kobo.
    const markupValue = nairaToKobo(String(data.markupValue));

    // Create the global pricing rule.
    const pricingRule = await PricingRule.create({
        markupValue,
    });

    return {
        ...pricingRule,
        markupValue: koboToNaira(pricingRule.markupValue),
    };
};

// Get global pricing rule.
export const getPricingRule = async () => {
    const pricingRule = await getGlobalPricingRule();

    return {
        ...pricingRule,
        markupValue: koboToNaira(pricingRule.markupValue),
    };
};

// Get global pricing history.
export const getPricingHistory = async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;

    const history = await PriceHistory
        .where({})
        .orderBy((record) => record.createdAt.desc())
        .offset(offset)
        .limit(limit)
        .all();

    const { total } = await PriceHistory
        .aggregate((a) => ({
            total: a.count(),
        }));

    return {
        history: history.map((record) => ({
            ...record,
            oldMarkup: koboToNaira(record.oldMarkup),
            newMarkup: koboToNaira(record.newMarkup),
        })),
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// Update global pricing markup and record its history.
export const updatePricingRule = async (data, changedBy = null) => {
    const markupValue = nairaToKobo(String(data.markupValue));

    const result = await db.transaction(async (tx) => {
        // Retrieve the current global pricing rule.
        const existingRule = await tx.orm.public.PricingRule
            .where({})
            .first();

        if (!existingRule) {
            throw new ApiError(404, 'Global pricing rule not found');
        }

        // Avoid creating history for an unchanged markup.
        if (existingRule.markupValue === markupValue) {
            throw new ApiError(
                400,
                'New markup is the same as the current markup'
            );
        }

        // Update the global pricing rule.
        const updatedRule = await tx.orm.public.PricingRule
            .where({ id: existingRule.id })
            .update({ markupValue });

        // Record the markup change.
        await tx.orm.public.PriceHistory.create({
            pricingRuleId: existingRule.id,
            oldMarkup: existingRule.markupValue,
            newMarkup: markupValue,
            changedBy,
        });

        return updatedRule;
    });

    return {
        ...result,
        markupValue: koboToNaira(result.markupValue),
    };
};

// Activate or deactivate global pricing rule.
export const updatePricingRuleStatus = async (isActive) => {
    const pricingRule = await getGlobalPricingRule();

    if (pricingRule.isActive === isActive) {
        throw new ApiError(
            400,
            `Global pricing rule is already ${isActive ? 'active' : 'inactive'}`
        );
    }

    const updatedRule = await PricingRule
        .where({ id: pricingRule.id })
        .update({ isActive });

    return {
        ...updatedRule,
        markupValue: koboToNaira(updatedRule.markupValue),
    };
};

// Calculate selling price for a service in a selected country.
export const calculateServicePrice = async (serviceId, countryId) => {
    const service = await Service
        .where({ id: serviceId })
        .first();

    if (!service || !service.isActive) {
        throw new ApiError(404, 'Active service not found');
    }

    const country = await Country
        .where({ id: countryId })
        .first();

    if (!country || !country.isActive) {
        throw new ApiError(404, 'Active country not found');
    }

    const serviceCountry = await ServiceCountry
        .where({ serviceId, countryId })
        .first();

    if (!serviceCountry || !serviceCountry.isActive) {
        throw new ApiError(
            400,
            'This service is not available in the selected country'
        );
    }

    // Retrieve the global pricing rule.
    const pricingRule = await getGlobalPricingRule();

    if (!pricingRule.isActive) {
        throw new ApiError(
            400,
            'Global pricing rule is inactive'
        );
    }

    const supplierOffer = await getBestSupplierOffer(
        serviceId,
        countryId
    );

    const exchangeRate = await getCurrentExchangeRate();

    const calculation = calculateSellingPrice(
        supplierOffer.supplierPrice,
        exchangeRate.rate,
        pricingRule.markupValue
    );

    return {
        service: {
            id: service.id,
            name: service.name,
        },
        country: {
            id: country.id,
            name: country.name,
            code: country.code,
        },
        supplier: {
            id: supplierOffer.supplier.id,
            name: supplierOffer.supplier.name,
        },

        // Supplier price: USD cents to USD.
        supplierPrice: centsToUsd(supplierOffer.supplierPrice),

        exchangeRate: exchangeRate.rate,
        exchangeRateDate: exchangeRate.rateDate,

        // Customer-facing values: kobo to naira.
        markupValue: koboToNaira(pricingRule.markupValue),
        supplierCost: koboToNaira(calculation.supplierCostKobo),
        sellingPrice: koboToNaira(calculation.sellingPrice),
    };
};

// Catalogue
export const getCatalogueManagement = async (page = 1, limit = 20, search = '') => {
    page = Math.max(1, Number(page) || 1);
    limit = Math.max(1, Number(limit) || 20);

    const pricingRule = await getGlobalPricingRule();

    const exchangeRate = await getCurrentExchangeRate();

    const supplierServices = await SupplierService.where({}).all();

    const [suppliers, services, countries] = await Promise.all([
        Supplier.where({}).all(),
        Service.where({}).all(),
        Country.where({}).all(),
    ]);

    const supplierMap = new Map(suppliers.map((item) => [item.id, item]));
    const serviceMap = new Map(services.map((item) => [item.id, item]));
    const countryMap = new Map(countries.map((item) => [item.id, item]));

    let catalogue = supplierServices
        .map((offer) => {
            const supplier = supplierMap.get(offer.supplierId);
            const service = serviceMap.get(offer.serviceId);
            const country = countryMap.get(offer.countryId);

            if (!supplier || !service || !country) return null;

            const calculation = calculateSellingPrice(
                offer.supplierPrice,
                exchangeRate.rate,
                pricingRule.markupValue
            );

            return {
                id: offer.id,

                service: {
                    id: service.id,
                    name: service.name,
                    slug: service.slug,
                },

                country: {
                    id: country.id,
                    name: country.name,
                    code: country.isoCode,
                    flag: country.flag,
                },

                supplier: {
                    id: supplier.id,
                    name: supplier.name,
                },

                supplierPrice: centsToUsd(offer.supplierPrice),

                supplierCost: koboToNaira(calculation.supplierCostKobo),

                markupValue: koboToNaira(pricingRule.markupValue),

                sellingPrice: koboToNaira(calculation.sellingPrice),

                isAvailable: offer.isAvailable,
            };
        })
        .filter(Boolean);

    if (search.trim()) {
        const term = search.trim().toLowerCase();

        catalogue = catalogue.filter((item) =>
            item.service.name.toLowerCase().includes(term) ||
            item.country.name.toLowerCase().includes(term) ||
            item.supplier.name.toLowerCase().includes(term)
        );
    }

    const total = catalogue.length;

    const offset = (page - 1) * limit;

    const paginatedCatalogue = catalogue.slice(offset, offset + limit);

    return {
        catalogue: paginatedCatalogue,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};


export const getLiveServicePrice = async (serviceId, countryId) => {
    // Validate service.
    const service = await Service
        .where({ id: serviceId })
        .first();

    if (!service || !service.isActive) {
        throw new ApiError(404, 'Active service not found');
    }

    // Validate country.
    const country = await Country
        .where({ id: countryId })
        .first();

    if (!country || !country.isActive) {
        throw new ApiError(404, 'Active country not found');
    }

    // Confirm service is available in this country.
    const serviceCountry = await ServiceCountry
        .where({ serviceId, countryId })
        .first();

    if (!serviceCountry || !serviceCountry.isActive) {
        throw new ApiError(
            400,
            'This service is not available in the selected country'
        );
    }

    // Fetch current products from 5SIM.
    const products = await getFiveSimProducts(
        country.slug,
        'any'
    );

    // Retrieve the selected service's offer.
    const offer = products?.[service.slug];

    if (!offer || Number(offer.Qty) <= 0) {
        throw new ApiError(
            404,
            'This service is currently unavailable in the selected country'
        );
    }

    const supplierPriceCents = usdToCents(String(offer.Price));

    if (
        !Number.isFinite(supplierPriceCents) ||
        supplierPriceCents <= 0
    ) {
        throw new ApiError(502, 'Invalid supplier price received');
    }

    // Get global pricing rule.
    const pricingRule = await getGlobalPricingRule();

    if (!pricingRule.isActive) {
        throw new ApiError(400, 'Global pricing rule is inactive');
    }

    // Get current exchange rate.
    const exchangeRate = await getCurrentExchangeRate();

    // Calculate Numly selling price.
    const calculation = calculateSellingPrice(
        supplierPriceCents,
        exchangeRate.rate,
        pricingRule.markupValue
    );

    return {
        service: {
            id: service.id,
            name: service.name,
        },
        country: {
            id: country.id,
            name: country.name,
        },
        available: true,
        availableQuantity: Number(offer.Qty),
        sellingPrice: koboToNaira(calculation.sellingPrice),
    };
};
