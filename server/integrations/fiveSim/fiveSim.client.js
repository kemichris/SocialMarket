
import axios from 'axios';

import { Supplier } from '../../prisma/model.js';
import { getSupplierCredentials } from '../../services/supplier.service.js';
import ApiError from '../../utils/apiError.utils.js';

// Create the 5SIM HTTP client.
const fiveSimClient = axios.create({
    baseURL: process.env.FIVESIM_BASE_URL,
    headers: {
        Accept: 'application/json',
    },
    timeout: 15000,
});

// Attach the supplier's API key before every request.
fiveSimClient.interceptors.request.use(
    async (config) => {
        const supplier = await Supplier
            .where({ slug: 'five-sim' })
            .first();

        if (!supplier) {
            throw new ApiError(404, '5SIM supplier record not found.');
        }

        if (supplier.status !== 'ACTIVE') {
            throw new ApiError(503, '5SIM supplier is not active.');
        }

        const credentials = await getSupplierCredentials(supplier.id);

        if (!credentials.apiKey) {
            throw new ApiError(500, '5SIM API key is not configured.');
        }

        config.headers.Authorization = `Bearer ${credentials.apiKey}`;

        return config;
    },
    (error) => Promise.reject(error)
);

export default fiveSimClient;
