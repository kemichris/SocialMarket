import api from '../utils/axios';

// Initialize wallet deposit.
export const initializeDeposit = async (payload) => {
    const { data } = await api.post('/payments/deposit', payload);
    return data;
};

// Verify wallet deposit.
export const verifyDeposit = async (paymentReference) => {
    const { data } = await api.post('/payments/verify', {
        paymentReference,
    });

    return data.data;
};


// Get paginated customer payment history.
export const getPaymentHistory = async (page = 1, limit = 15, status = '') => {
    const { data } = await api.get('/payments/history', {
        params: {
            page,
            limit,
            ...(status ? { status } : {}),
        },
    });

    return data.data;
};
