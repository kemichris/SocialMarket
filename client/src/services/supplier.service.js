import api from "../utils/axios";
export const getSuppliers = async (params = {}) => {
    const { data } = await api.get('/suppliers', { params });
    return data;
};
export const createSupplier = async (payload) => {
    const { data } = await api.post("/suppliers", payload);
    return data;
};
export const updateSupplier = async (id, payload) => {
    const { data } = await api.patch(`/suppliers/${id}`, payload);
    return data;
};
export const deleteSupplier = async (id) => {
    const { data } = await api.delete(`/suppliers/${id}`);
    return data;
};
