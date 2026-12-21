import axios from 'axios';
import ApiError from '../../utils/apiError.utils.js';

const exchangeRateClient = axios.create({
    baseURL: 'https://api.frankfurter.dev/v2',
    timeout: 15000,
    headers: {
        Accept: 'application/json',
    },
});

// Fetch the latest USD/NGN reference rate.
export const getLatestUsdNgnRate = async () => {
    try {
        const response = await exchangeRateClient.get('/rate/USD/NGN');

        const { base, quote, rate, date } = response.data;

        if (
            base !== 'USD' ||
            quote !== 'NGN' ||
            typeof rate !== 'number' ||
            !Number.isFinite(rate) ||
            rate <= 0 ||
            !date
        ) {
            throw new ApiError(502, 'Invalid exchange rate response');
        }

        return {
            base,
            quote,
            rate: String(rate),
            date,
            source: 'FRANKFURTER',
        };
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(
            502,
            'Unable to retrieve the latest USD/NGN exchange rate'
        );
    }
};

export default exchangeRateClient;
