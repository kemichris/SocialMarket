import api from "../utils/axios";
export const getServices = async (params = {}) => {
    const { data } = await api.get("/services", {
        params,
    });
    return data;
};
export const getCountries = async (params = {}) => {
    const { data } = await api.get("/countries", {
        params,
    });
    return data;
};
export const getCatalogueManagement = async (params = {}) => {
    const { data } = await api.get('/pricing/catalogue', { params });
    return data;
};
