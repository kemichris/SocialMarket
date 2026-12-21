import { Wallet } from '../prisma/model.js';

import ApiError from '../utils/apiError.utils.js';

import { koboToNaira } from '../utils/money.utils.js';

export const getWallet = async (userId) => {
    const wallet = await Wallet
        .where({ userId })
        .first();

    if (!wallet) {
        throw new ApiError(404, 'Wallet not found.');
    }

    return {
        ...wallet,
        balance: koboToNaira(wallet.balance),
    };
};
