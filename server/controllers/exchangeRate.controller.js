
import * as exchangeRateServices from '../services/exchangeRate.service.js';

// Manually synchronize exchange rate
export const syncExchangeRate = async (req, res, next) => {
    try {
        const exchangeRate = await exchangeRateServices.syncExchangeRate();

        res.status(200).json({
            success: true,
            message: 'Exchange rate synchronized successfully',
            data: exchangeRate,
        });
    } catch (error) {
        next(error);
    }
};

// Get latest exchange rate
export const getLatestExchangeRate = async (req, res, next) => {
    try {
        const exchangeRate = await exchangeRateServices.getLatestExchangeRate();

        res.status(200).json({
            success: true,
            message: 'Latest exchange rate retrieved successfully',
            data: exchangeRate,
        });
    } catch (error) {
        next(error);
    }
};

// Get exchange rate history
export const getExchangeRateHistory = async (req, res, next) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

        const result = await exchangeRateServices.getExchangeRateHistory(
            page,
            limit
        );

        res.status(200).json({
            success: true,
            message: 'Exchange rate history retrieved successfully',
            data: result.exchangeRates,
            pagination: result.pagination,
        });
    } catch (error) {
        next(error);
    }
};