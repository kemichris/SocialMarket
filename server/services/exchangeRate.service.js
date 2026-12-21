import { ExchangeRate } from '../prisma/model.js';
import ApiError from '../utils/apiError.utils.js';

import {
    getLatestUsdNgnRate,
} from '../integrations/exchangeRate/exchangeRate.client.js';

// Save exchange rate
export const saveExchangeRate = async (data) => {
    const rateDate = new Date(`${data.date}T00:00:00.000Z`);

    if (Number.isNaN(rateDate.getTime())) {
        throw new ApiError(502, 'Invalid exchange rate date');
    }

    // Check whether this exact rate has already been saved for this date.
    const existingRate = await ExchangeRate
        .where({
            base: data.base,
            quote: data.quote,
            rate: data.rate,
            rateDate,
        })
        .first();

    if (existingRate) {
        return existingRate;
    }

    return await ExchangeRate.create({
        base: data.base,
        quote: data.quote,
        rate: data.rate,
        source: data.source,
        rateDate,
    });
};

// Synchronize latest USD/NGN rate
export const syncExchangeRate = async () => {
    const rateData = await getLatestUsdNgnRate();

    const savedRate = await saveExchangeRate(rateData);

    return savedRate;
};

// Get latest stored exchange rate
export const getLatestExchangeRate = async () => {
    const exchangeRate = await ExchangeRate
        .where({
            base: 'USD',
            quote: 'NGN',
        })
        .orderBy((rate) => rate.rateDate.desc())
        .first();

    if (!exchangeRate) {
        throw new ApiError(404, 'No USD/NGN exchange rate found');
    }

    return exchangeRate;
};

// Get exchange rate history
export const getExchangeRateHistory = async (page = 1, limit = 10) => {
    const allRates = await ExchangeRate
        .where({
            base: 'USD',
            quote: 'NGN',
        })
        .orderBy((rate) => rate.rateDate.desc())
        .all();

    const total = allRates.length;
    const offset = (page - 1) * limit;

    return {
        exchangeRates: allRates.slice(offset, offset + limit),
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};
