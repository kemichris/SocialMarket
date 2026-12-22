import api from "../utils/axios";

export const getSuppliers = async () => {
  const { data } = await  api.get("/suppliers");
  return data;
};


export const createSupplier = async (payload: {
    name: string;
    slug: string;
    apiBaseUrl: string;
    currency: string;
}) => {
    const { data } = await api.post('/suppliers', payload);
    return data;
};

export const updateSupplier = async (id: string, payload: {
    name: string;
    slug: string;
    apiBaseUrl: string;
}) => {
    const { data } = await api.patch(`/suppliers/${id}`, payload);
    return data;
};


export const deleteSupplier = async (id: string) => {
    const { data } = await api.delete(`/suppliers/${id}`);
    return data;
};