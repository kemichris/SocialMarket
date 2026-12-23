
import {
    User,
    Wallet,
    WalletTransaction,
    Order,
} from "../prisma/model.js";

import ApiError from "../utils/apiError.utils.js";
import { koboToNaira } from "../utils/money.utils.js";

// Get User Dashboard Data
export const getUserDashboard = async (userId) => {
    if (!userId) {
        throw new ApiError(400, "User ID is required");
    }

    // Verify user exists
    const user = await User.where({ id: userId }).first();

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Retrieve user's wallet
    const wallet = await Wallet.where({ userId }).first();

    if (!wallet) {
        throw new ApiError(404, "User wallet not found");
    }

    // Retrieve dashboard statistics and recent transactions
    const [orders, recentTransactions] = await Promise.all([
        Order.where({
            userId,
            status: "COMPLETED",
        }).all(),

        WalletTransaction
            .where({ walletId: wallet.id })
            .orderBy((transaction) => transaction.createdAt.desc())
            .limit(5)
            .all(),
    ]);

    // Calculate total successful purchases
    const purchaseCount = orders.length;

    // Calculate total amount spent in kobo
    const totalSpentKobo = orders.reduce(
        (total, order) => total + order.sellingPrice,
        0
    );

    return {
        walletBalance: koboToNaira(wallet.balance),

        purchaseCount,

        totalSpend: koboToNaira(totalSpentKobo),

        recentTransactions: recentTransactions.map((transaction) => ({
            id: transaction.id,
            date: transaction.createdAt,
            reference: transaction.reference,
            type: transaction.type,
            amount: koboToNaira(transaction.amount),
            status: transaction.status,
        })),
    };
};
