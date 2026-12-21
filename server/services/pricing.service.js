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

import ApiError from '../utils/apiError.utils.js';

import {
    nairaToKobo,
    koboToNaira,
    centsToUsd,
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
    // Count all existing pricing rules.
    const { total } = await PricingRule
        .aggregate((a) => ({
            total: a.count(),
        }));

    // Only allow creation when no pricing rule exists.
    if (total >= 1) {
        throw new ApiError(
            409,
            'Global pricing rule already exists'
        );
    }

    // Convert frontend naira input to kobo.
    const markupValue = nairaToKobo(String(data.markupValue));

    // Create the global pricing rule with an automatically generated ID.
    const pricingRule = await PricingRule.create({
        markupValue,
    });

    // Return markup in naira.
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
