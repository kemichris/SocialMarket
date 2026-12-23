import api from "../utils/axios";
export const getNumberOrders = async (page = 1, limit = 10) => {
    const response = await api.get('/orders/numbers', {
        params: { page, limit },
    });
    return response.data;
};
