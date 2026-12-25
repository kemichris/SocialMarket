import api from '../utils/axios';


// Get paginated wallet transactions.
export const getWalletTransactions = async (
    page = 1,
    limit = 15,
    type = '',
    status = '',
) => {
    const { data } = await api.get('/wallet/transactions', {
        params: {
            page,
            limit,
            ...(type ? { type } : {}),
            ...(status ? { status } : {}),
        },
    });

    return data.data;
};