import { monnifyRequest } from './monnify.client.js';

import ApiError from '../../utils/apiError.utils.js';

const {
    MONNIFY_CONTRACT_CODE,
    MONNIFY_REDIRECT_URL,
} = process.env;

// Initialize a hosted checkout transaction.
export const initializeMonnifyPayment = async ({
    amount,
    customerName,
    customerEmail,
    paymentReference,
    description = 'Numly Wallet Deposit',
}) => {
    if (!MONNIFY_CONTRACT_CODE || !MONNIFY_REDIRECT_URL) {
        throw new ApiError(
            500,
            'Monnify configuration is incomplete.',
        );
    }

    if (!amount || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        throw new ApiError(400, 'Invalid payment amount.');
    }

    if (!customerName || !customerEmail || !paymentReference) {
        throw new ApiError(400, 'Required payment details are missing.');
    }

    try {
        const response = await monnifyRequest({
            method: 'POST',
            url: '/api/v1/merchant/transactions/init-transaction',
            data: {
                amount: Number(amount),
                customerName,
                customerEmail,
                paymentReference,
                paymentDescription: description,
                currencyCode: 'NGN',
                contractCode: MONNIFY_CONTRACT_CODE,
                redirectUrl: MONNIFY_REDIRECT_URL,
                paymentMethods: ['CARD', 'ACCOUNT_TRANSFER'],
            },
        });

        if (!response.checkoutUrl || !response.transactionReference) {
            throw new ApiError(
                502,
                'Monnify returned an invalid payment response.',
            );
        }

        return {
            paymentReference: response.paymentReference,
            transactionReference: response.transactionReference,
            checkoutUrl: response.checkoutUrl,
        };
    } catch (error) {
        if (error instanceof ApiError) throw error;

        throw new ApiError(
            502,
            'Unable to initialize Monnify payment.',
        );
    }
};

// Verify payment using our internal payment reference.
export const verifyMonnifyPayment = async (paymentReference) => {
    if (!paymentReference) {
        throw new ApiError(400, 'Payment reference is required.');
    }

    try {
        const response = await monnifyRequest({
            method: 'GET',
            url: '/api/v2/merchant/transactions/query',
            params: {
                paymentReference,
            },
        });

        return response;
    } catch (error) {
        if (error instanceof ApiError) throw error;

        throw new ApiError(
            502,
            'Unable to verify Monnify payment.',
        );
    }
};
