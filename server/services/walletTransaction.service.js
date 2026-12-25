import { db } from '../prisma/db.js';
import {
    Wallet,
    WalletTransaction,
} from '../prisma/model.js';

import ApiError from '../utils/apiError.utils.js';

import {
    nairaToKobo,
    koboToNaira,
} from '../utils/money.utils.js';

import { generateReference } from '../utils/reference.utils.js';

// Internal wallet transaction engine.
const processWalletTransaction = async ({
    userId,
    amount,
    type,
    description = null,
    direction,
    referencePrefix,
    reference = null,
    orderId = null,
    paymentId = null,
}) => {
    if (!Number.isSafeInteger(amount) || amount <= 0) {
        throw new ApiError(400, 'Invalid transaction amount.');
    }

    if (!['CREDIT', 'DEBIT'].includes(direction)) {
        throw new ApiError(400, 'Invalid transaction direction.');
    }

    const transactionReference = reference || generateReference(referencePrefix);

    return db.transaction(async (tx) => {
        const wallet = await tx.orm.public.Wallet
            .where({ userId })
            .forUpdate()
            .first();

        if (!wallet) {
            throw new ApiError(404, 'Wallet not found.');
        }

        if (wallet.status !== 'ACTIVE') {
            throw new ApiError(403, 'Wallet is not active.');
        }

        const balanceBefore = wallet.balance;

        let balanceAfter;

        if (direction === 'CREDIT') {
            balanceAfter = balanceBefore + amount;
        } else {
            if (balanceBefore < amount) {
                throw new ApiError(400, 'Insufficient wallet balance.');
            }

            balanceAfter = balanceBefore - amount;
        }

        if (!Number.isSafeInteger(balanceAfter)) {
            throw new ApiError(400, 'Wallet balance exceeds the safe limit.');
        }

        await tx.orm.public.Wallet
            .where({ id: wallet.id })
            .update({ balance: balanceAfter });

        const transaction = await tx.orm.public.WalletTransaction.create({
            walletId: wallet.id,
            reference: transactionReference,
            type,
            amount,
            balanceBefore,
            balanceAfter,
            status: 'SUCCESSFUL',
            description,
            orderId,
            paymentId,
        });

        return {
            transaction: {
                ...transaction,
                amount: koboToNaira(transaction.amount),
                balanceBefore: koboToNaira(transaction.balanceBefore),
                balanceAfter: koboToNaira(transaction.balanceAfter),
            },
            wallet: {
                id: wallet.id,
                userId: wallet.userId,
                balance: koboToNaira(balanceAfter),
                currency: wallet.currency,
            },
        };
    });
};

// Credit wallet.
export const creditWallet = async ({
    userId,
    amount,
    type = 'DEPOSIT',
    description,
    paymentId = null,
    reference = null,
}) => {
    if (!['DEPOSIT', 'REFUND', 'ADJUSTMENT'].includes(type)) {
        throw new ApiError(400, 'Invalid wallet credit transaction type.');
    }

    const amountInKobo = nairaToKobo(String(amount));

    return processWalletTransaction({
    userId,
    amount: amountInKobo,
    type,
    description,
    paymentId,
    reference,
    direction: 'CREDIT',
    referencePrefix: type === 'DEPOSIT' ? 'DEP' : type === 'REFUND' ? 'REF' : 'ADJ',
});
};

// Debit wallet.
export const debitWallet = async ({
    userId,
    amount,
    type = 'PURCHASE',
    description,
    orderId = null,
}) => {
    if (!['PURCHASE', 'ADJUSTMENT'].includes(type)) {
        throw new ApiError(400, 'Invalid wallet debit transaction type.');
    }

    const amountInKobo = nairaToKobo(String(amount));

    return processWalletTransaction({
        userId,
        amount: amountInKobo,
        type,
        description,
        orderId,
        direction: 'DEBIT',
        referencePrefix: type === 'PURCHASE' ? 'PUR' : 'ADJ',
    });
};

// Get paginated wallet transactions with optional filters.
export const getWalletTransactions = async (
    userId,
    page = 1,
    limit = 10,
    type = null,
    status = null,
) => {
    const wallet = await Wallet
        .where({ userId })
        .first();

    if (!wallet) {
        throw new ApiError(404, 'Wallet not found.');
    }

    const offset = (page - 1) * limit;

    // Build transaction filters.
    const where = {
        walletId: wallet.id,
        ...(type ? { type } : {}),
        ...(status ? { status } : {}),
    };

    // Fetch transactions using server-side pagination.
    const transactions = await WalletTransaction
        .where(where)
        .orderBy((transaction) => transaction.createdAt.desc())
        .offset(offset)
        .limit(limit)
        .all();

    // Count transactions matching the same filters.
    const { total } = await WalletTransaction
        .where(where)
        .aggregate((a) => ({
            total: a.count(),
        }));

    const totalPages = Math.ceil(total / limit);

    return {
        transactions: transactions.map((transaction) => ({
            ...transaction,
            amount: koboToNaira(transaction.amount),
            balanceBefore: koboToNaira(transaction.balanceBefore),
            balanceAfter: koboToNaira(transaction.balanceAfter),
        })),
        pagination: {
            total,
            page,
            limit,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        },
    };
};

