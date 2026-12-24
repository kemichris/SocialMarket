
import crypto from 'node:crypto';

import ApiError from '../utils/apiError.utils.js';
import { verifyWalletDeposit } from '../services/payment.service.js';

const {
    MONNIFY_SECRET_KEY,
    MONNIFY_ENV,
} = process.env;

// Validate Monnify's webhook signature.
const verifyWebhookSignature = (rawBody, signature) => {
    if (!MONNIFY_SECRET_KEY || !rawBody || !signature) {
        return false;
    }

    const expectedSignature = crypto
        .createHmac('sha512', MONNIFY_SECRET_KEY)
        .update(rawBody)
        .digest('hex');

    const received = Buffer.from(signature, 'hex');
    const expected = Buffer.from(expectedSignature, 'hex');

    return (
        received.length === expected.length &&
        crypto.timingSafeEqual(received, expected)
    );
};

// Handle Monnify transaction notifications.
export const handleMonnifyWebhook = async (req, res, next) => {
    try {
        const signature = req.headers['monnify-signature'];

        // Monnify does not send signatures in sandbox.
        if (MONNIFY_ENV !== 'sandbox') {
            const isValid = verifyWebhookSignature(
                req.rawBody,
                signature,
            );

            if (!isValid) {
                throw new ApiError(401, 'Invalid Monnify webhook signature.');
            }
        }

        const { eventType, eventData } = req.body;

        // We only process successful collection notifications.
        if (eventType !== 'SUCCESSFUL_TRANSACTION') {
            return res.status(200).json({
                success: true,
                message: 'Webhook event acknowledged.',
            });
        }

        const paymentReference = eventData?.paymentReference;

        if (!paymentReference) {
            throw new ApiError(400, 'Payment reference is missing.');
        }

        // The payment service independently verifies the transaction
        // with Monnify before crediting the wallet.
        await verifyWalletDeposit(paymentReference);

        return res.status(200).json({
            success: true,
            message: 'Webhook processed successfully.',
        });
    } catch (error) {
        next(error);
    }
};
