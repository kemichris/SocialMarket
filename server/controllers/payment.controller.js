
import * as paymentServices from '../services/payment.service.js';
import ApiError from '../utils/apiError.utils.js';

// Initialize wallet deposit.
export const initializeDeposit = async (req, res, next) => {
    try {
        const { amount } = req.body;

        const result = await paymentServices.initializeWalletDeposit({
            userId: req.user.id,
            amount,
        });

        res.status(200).json({
            success: true,
            message: 'Deposit initialized successfully.',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

// Verify wallet deposit.
export const verifyDeposit = async (req, res, next) => {
    try {
        const { paymentReference } = req.body;

        const result = await paymentServices.verifyWalletDeposit(
            paymentReference,
            req.user.id,
        );

        res.status(200).json({
            success: true,
            message: 'Payment verification completed.',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};



// Get customer's payment history.
export const getPaymentHistoryController = async (req, res, next) => {
    try {
        const { page = '1', limit = '10', status } = req.query;

        // Validate pagination parameters.
        const parsedPage = Number(page);
        const parsedLimit = Number(limit);

        if (
            !Number.isInteger(parsedPage) ||
            parsedPage < 1
        ) {
            throw new ApiError(400, 'Invalid page number.');
        }

        if (
            !Number.isInteger(parsedLimit) ||
            parsedLimit < 1 ||
            parsedLimit > 100
        ) {
            throw new ApiError(400, 'Limit must be between 1 and 100.');
        }

        // Validate payment status when supplied.
        const allowedStatuses = [
            'PENDING',
            'SUCCESSFUL',
            'FAILED',
        ];

        if (
            status &&
            !allowedStatuses.includes(status)
        ) {
            throw new ApiError(400, 'Invalid payment status.');
        }

        const result = await paymentServices.getPaymentHistory(req.user.id, {
            page: parsedPage,
            limit: parsedLimit,
            status,
        });

        return res.status(200).json({
            success: true,
            message: 'Payment history retrieved successfully.',
            data: result,
        });

    } catch (error) {
        next(error);
    }
};
