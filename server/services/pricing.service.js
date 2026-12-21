
import {
    PricingRule,
    Service,
    Country,
    ServiceCountry,
    SupplierService,
    Supplier,
    ExchangeRate,
} from '../prisma/model.js';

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
    const existingRule = await PricingRule
        .where({})
        .first();

    if (existingRule) {
        throw new ApiError(
            409,
            'Global pricing rule already exists'
        );
    }

    const markupValue = nairaToKobo(String(data.markupValue));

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

// Update global pricing markup.
export const updatePricingRule = async (data) => {
    const existingRule = await getGlobalPricingRule();

    const markupValue = nairaToKobo(String(data.markupValue));

    const updatedRule = await PricingRule
        .where({ id: existingRule.id })
        .update({
            markupValue,
        });

    return {
        ...updatedRule,
        markupValue: koboToNaira(updatedRule.markupValue),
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

    const pricingRule = await getGlobalPricingRule();

    if (!pricingRule.isActive) {
        throw new ApiError(400, 'Global pricing rule is inactive');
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
        supplierPrice: centsToUsd(supplierOffer.supplierPrice),
        exchangeRate: exchangeRate.rate,
        exchangeRateDate: exchangeRate.rateDate,
        markupValue: koboToNaira(pricingRule.markupValue),
        supplierCost: koboToNaira(calculation.supplierCostKobo),
        sellingPrice: koboToNaira(calculation.sellingPrice),
    };
};
