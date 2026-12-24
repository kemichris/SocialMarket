import { db } from '../prisma/db.js';
import {
    Payment,
    Wallet,
    WalletTransaction,
    User,
} from '../prisma/model.js';

import ApiError from '../utils/apiError.utils.js';

import {
    nairaToKobo,
    koboToNaira,
} from '../utils/money.utils.js';

import { generateReference } from '../utils/reference.utils.js';

import {
    initializeMonnifyPayment,
    verifyMonnifyPayment,
} from '../integrations/monnify/monnify.payment.js';



// Initialize a customer's wallet deposit.
export const initializeWalletDeposit = async ({
    userId,
    amount,
}) => {
    if (!userId) {
        throw new ApiError(400, 'Authenticated user is required.');
    }

    // Convert the requested amount to kobo for database storage.
    const amountInKobo = nairaToKobo(String(amount));

    if (!Number.isSafeInteger(amountInKobo) || amountInKobo <= 0) {
        throw new ApiError(400, 'Invalid deposit amount.');
    }

    // Fetch the authenticated customer's details.
    const user = await User
        .where({ id: userId })
        .first();

    if (!user) {
        throw new ApiError(404, 'User not found.');
    }

    if (!user.username || !user.email) {
        throw new ApiError(400, 'Your account details are incomplete.');
    }

    // Check that the customer has an active wallet.
    const wallet = await Wallet
        .where({ userId })
        .first();

    if (!wallet) {
        throw new ApiError(404, 'Wallet not found.');
    }

    if (wallet.status !== 'ACTIVE') {
        throw new ApiError(403, 'Wallet is not active.');
    }

    // Generate our internal payment reference.
    const paymentReference = generateReference('PAY');

    // Create a pending payment record before contacting Monnify.
    const payment = await Payment.create({
        userId,
        reference: paymentReference,
        provider: 'MONNIFY',
        amount: amountInKobo,
        currency: 'NGN',
        status: 'PENDING',
    });

    // Initialize the hosted checkout session.
    const monnifyResponse = await initializeMonnifyPayment({
        amount: Number(koboToNaira(amountInKobo)),
        customerName: user.username,
        customerEmail: user.email,
        paymentReference,
        description: 'Numly Wallet Deposit',
    });

    // Save the provider's transaction reference.
    await Payment
        .where({ id: payment.id })
        .update({
            providerReference: monnifyResponse.transactionReference,
        });

    return {
        paymentReference,
        transactionReference: monnifyResponse.transactionReference,
        checkoutUrl: monnifyResponse.checkoutUrl,
        amount: koboToNaira(amountInKobo),
        currency: 'NGN',
    };
};


// Verify a deposit and credit the customer's wallet.
export const verifyWalletDeposit = async (paymentReference, userId = null) => {
    if (!paymentReference) {
        throw new ApiError(400, 'Payment reference is required.');
    }

    // Find our internal payment record.
    const existingPayment = await Payment
        .where({
            reference: paymentReference,
            provider: 'MONNIFY',
            ...(userId ? { userId } : {}),
        })
        .first();

    if (!existingPayment) {
        throw new ApiError(404, 'Payment not found.');
    }

    // Prevent an already successful payment from being credited again.
    if (existingPayment.status === 'SUCCESSFUL') {
        return {
            status: 'SUCCESSFUL',
            alreadyProcessed: true,
            amount: koboToNaira(existingPayment.amount),
        };
    }

    // Ask Monnify for the authoritative payment status.
    const verifiedPayment = await verifyMonnifyPayment(paymentReference);

    if (verifiedPayment.paymentStatus !== 'PAID') {
        return {
            status: verifiedPayment.paymentStatus,
            alreadyProcessed: false,
            message: 'Payment has not been confirmed.',
        };
    }

    // Validate the amount and currency against our payment record.
    const amountPaidInKobo = nairaToKobo(
        String(verifiedPayment.amountPaid),
    );

    if (
        amountPaidInKobo !== existingPayment.amount ||
        verifiedPayment.currency !== 'NGN'
    ) {
        throw new ApiError(
            400,
            'Payment amount or currency does not match.',
        );
    }

    // Ensure the provider reference matches our saved record.
    if (
        existingPayment.providerReference &&
        existingPayment.providerReference !== verifiedPayment.transactionReference
    ) {
        throw new ApiError(400, 'Payment reference mismatch.');
    }

    // Atomically update the payment, wallet and wallet transaction.
    return db.transaction(async (tx) => {
        const payment = await tx.orm.public.Payment
            .where({ id: existingPayment.id })
            .forUpdate()
            .first();

        if (!payment) {
            throw new ApiError(404, 'Payment not found.');
        }

        // Another request may have completed this payment already.
        if (payment.status === 'SUCCESSFUL') {
            return {
                status: 'SUCCESSFUL',
                alreadyProcessed: true,
                amount: koboToNaira(payment.amount),
            };
        }

        if (payment.status !== 'PENDING') {
            throw new ApiError(400, 'Payment is no longer pending.');
        }

        if (payment.amount !== amountPaidInKobo) {
            throw new ApiError(400, 'Payment amount mismatch.');
        }

        const wallet = await tx.orm.public.Wallet
            .where({ userId: payment.userId })
            .forUpdate()
            .first();

        if (!wallet) {
            throw new ApiError(404, 'Wallet not found.');
        }

        if (wallet.status !== 'ACTIVE') {
            throw new ApiError(403, 'Wallet is not active.');
        }

        const balanceBefore = wallet.balance;
        const balanceAfter = balanceBefore + payment.amount;

        if (!Number.isSafeInteger(balanceAfter)) {
            throw new ApiError(400, 'Wallet balance exceeds the safe limit.');
        }

        // Credit the wallet.
        await tx.orm.public.Wallet
            .where({ id: wallet.id })
            .update({
                balance: balanceAfter,
            });

        // Create the wallet ledger transaction.
        const walletTransaction = await tx.orm.public.WalletTransaction.create({
            walletId: wallet.id,
            reference: generateReference('DEP'),
            type: 'DEPOSIT',
            amount: payment.amount,
            balanceBefore,
            balanceAfter,
            status: 'SUCCESSFUL',
            description: 'Wallet deposit via Monnify',
            paymentId: payment.id,
        });

        // Mark the payment as successful.
        await tx.orm.public.Payment
            .where({ id: payment.id })
            .update({
                status: 'SUCCESSFUL',
                providerReference: verifiedPayment.transactionReference,
                paymentMethod: verifiedPayment.paymentMethod,
                verifiedAt: new Date(),
            });

        return {
            status: 'SUCCESSFUL',
            alreadyProcessed: false,
            paymentReference: payment.reference,
            transactionReference: walletTransaction.reference,
            amount: koboToNaira(payment.amount),
            walletBalance: koboToNaira(balanceAfter),
        };
    });
};



// Get paginated payment history for a customer.
export const getPaymentHistory = async (userId, options = {}) => {
    const page = Math.max(1, Number(options.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(options.limit) || 10));

    const offset = (page - 1) * limit;

    // Build the filter using the customer's ID.
    const where = {
        userId,
        ...(options.status ? { status: options.status } : {}),
    };

    // Fetch the customer's payments.
    const payments = await Payment
        .where(where)
        .orderBy((payment) => payment.createdAt.desc())
        .offset(offset)
        .limit(limit)
        .all();

    // Count matching payments for pagination.
    const countResult = await Payment
        .where(where)
        .aggregate((aggregate) => ({
            total: aggregate.count(),
        }));

    const totalItems = countResult.total;

    return {
        payments: payments.map((payment) => ({
            id: payment.id,
            reference: payment.reference,
            provider: payment.provider,
            providerReference: payment.providerReference,
            amount: koboToNaira(payment.amount),
            currency: payment.currency,
            status: payment.status,
            paymentMethod: payment.paymentMethod,
            verifiedAt: payment.verifiedAt,
            createdAt: payment.createdAt,
        })),
        pagination: {
            currentPage: page,
            limit,
            totalItems,
            totalPages: Math.ceil(totalItems / limit),
            hasNextPage: page < Math.ceil(totalItems / limit),
            hasPreviousPage: page > 1,
        },
    };
};

