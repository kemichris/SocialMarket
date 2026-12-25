
import * as walletServices from '../services/wallet.service.js';
import * as walletTransactionServices from '../services/walletTransaction.service.js';

// Get customer's wallet.
export const getWallet = async (req, res, next) => {
    try {
        const wallet = await walletServices.getWallet(req.user.id);

        res.status(200).json({
            success: true,
            message: 'Wallet retrieved successfully.',
            data: wallet,
        });
    } catch (error) {
        next(error);
    }
};

// Get customer's wallet transactions.
export const getWalletTransactions = async (req, res, next) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);

        const limit = Math.min(
            100,
            Math.max(1, Number(req.query.limit) || 10)
        );

        const { type, status } = req.query;

        // Validate transaction type.
        const allowedTypes = [
            'DEPOSIT',
            'PURCHASE',
            'REFUND',
            'ADJUSTMENT',
        ];

        if (type && !allowedTypes.includes(type)) {
            throw new ApiError(400, 'Invalid transaction type.');
        }

        // Validate transaction status.
        const allowedStatuses = [
            'PENDING',
            'SUCCESSFUL',
            'FAILED',
            'REVERSED',
        ];

        if (status && !allowedStatuses.includes(status)) {
            throw new ApiError(400, 'Invalid transaction status.');
        }

        const result = await walletTransactionServices.getWalletTransactions(
            req.user.id,
            page,
            limit,
            type || null,
            status || null,
        );

        return res.status(200).json({
            success: true,
            message: 'Wallet transactions retrieved successfully.',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

