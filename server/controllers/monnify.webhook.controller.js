
import crypto from 'node:crypto';

import ApiError from '../utils/apiError.utils.js';
import { verifyWalletDeposit } from '../services/payment.service.js';

const {
    MONNIFY_SECRET_KEY,
    MONNIFY_ENV,
} = process.env;

// Validate Monnify's production webhook signature.
const verifyWebhookSignature = (rawBody, signature) => {
    if (
        !MONNIFY_SECRET_KEY ||
        !Buffer.isBuffer(rawBody) ||
        !signature ||
        !/^[a-fA-F0-9]{128}$/.test(signature)
    ) {
        return false;
    }

    const expectedSignature = crypto
        .createHmac('sha512', MONNIFY_SECRET_KEY)
        .update(rawBody)
        .digest();

    const receivedSignature = Buffer.from(signature, 'hex');

    return (
        receivedSignature.length === expectedSignature.length &&
        crypto.timingSafeEqual(receivedSignature, expectedSignature)
    );
};

// Handle Monnify transaction notifications.
export const handleMonnifyWebhook = async (req, res, next) => {
    try {
        const signature = req.headers['monnify-signature'];

        // Sandbox notifications do not contain a signature.
        // Production notifications must have a valid signature.
        if (MONNIFY_ENV !== 'sandbox') {
            const isValid = verifyWebhookSignature(
                req.rawBody,
                signature,
            );

            if (!isValid) {
                throw new ApiError(
                    401,
                    'Invalid Monnify webhook signature.',
                );
            }
        }

        // Validate the incoming webhook payload.
        const { eventType, eventData } = req.body || {};
        console.log('[MONNIFY WEBHOOK RECEIVED]', {
            eventType,
            paymentReference: eventData?.paymentReference,
            receivedAt: new Date().toISOString(),
        });

        if (!eventType || typeof eventType !== 'string') {
            throw new ApiError(400, 'Invalid webhook event.');
        }

        // Acknowledge events that are not successful collections.
        if (eventType !== 'SUCCESSFUL_TRANSACTION') {
            return res.status(200).json({
                success: true,
                message: 'Webhook event acknowledged.',
            });
        }

        const paymentReference = eventData?.paymentReference;

        if (
            !paymentReference ||
            typeof paymentReference !== 'string'
        ) {
            throw new ApiError(
                400,
                'Payment reference is missing.',
            );
        }

        // Verify directly with Monnify before crediting the wallet.
        // The payment service handles duplicate processing safely.
        const result = await verifyWalletDeposit(paymentReference);

        console.log('[MONNIFY WEBHOOK PROCESSED]', {
            paymentReference,
            status: result.status,
            alreadyProcessed: result.alreadyProcessed,
        });

        return res.status(200).json({
            success: true,
            message: 'Webhook processed successfully.',
            data: {
                status: result.status,
                alreadyProcessed: result.alreadyProcessed,
            },
        });

    } catch (error) {
        // A failed processing attempt must not receive a success response.
        // Monnify can retry when it does not receive a successful acknowledgement.
        next(error);
    }
};
