import axios from 'axios';
import ApiError from '../../utils/apiError.utils.js';

const {
    MONNIFY_API_KEY,
    MONNIFY_SECRET_KEY,
    MONNIFY_BASE_URL,
} = process.env;

const monnifyClient = axios.create({
    baseURL: MONNIFY_BASE_URL || 'https://sandbox.monnify.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Generate an access token from Monnify.
export const getMonnifyAccessToken = async () => {
    if (!MONNIFY_API_KEY || !MONNIFY_SECRET_KEY) {
        throw new ApiError(500, 'Monnify API credentials are missing.');
    }

    try {
        const credentials = Buffer
            .from(`${MONNIFY_API_KEY}:${MONNIFY_SECRET_KEY}`)
            .toString('base64');

        const { data } = await monnifyClient.post(
            '/api/v1/auth/login',
            {},
            {
                headers: {
                    Authorization: `Basic ${credentials}`,
                },
            },
        );

        if (!data.requestSuccessful || !data.responseBody?.accessToken) {
            throw new ApiError(502, 'Monnify authentication failed.');
        }

        return data.responseBody.accessToken;
    } catch (error) {
        if (error instanceof ApiError) throw error;

        throw new ApiError(
            502,
            error.response?.data?.responseMessage ||
            'Unable to authenticate with Monnify.',
        );
    }
};

// Make authenticated requests to Monnify.
export const monnifyRequest = async (config) => {
    try {
        const accessToken = await getMonnifyAccessToken();

        const { data } = await monnifyClient({
            ...config,
            headers: {
                ...config.headers,
                Authorization: `Bearer ${accessToken}`,
            },
        });

        if (!data.requestSuccessful) {
            throw new ApiError(
                502,
                data.responseMessage || 'Monnify request failed.',
            );
        }

        return data.responseBody;
    } catch (error) {
        if (error instanceof ApiError) throw error;

        throw new ApiError(
            502,
            error.response?.data?.responseMessage ||
            'Unable to communicate with Monnify.',
        );
    }
};

export default monnifyClient;
