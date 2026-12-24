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
