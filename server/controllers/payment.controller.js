
import { initializeWalletDeposit, verifyWalletDeposit } from '../services/payment.service.js';

// Initialize wallet deposit.
export const initializeDeposit = async (req, res, next) => {
    try {
        const { amount } = req.body;

        const result = await initializeWalletDeposit({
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

        const result = await verifyWalletDeposit(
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
