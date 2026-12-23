
import api from "../utils/axios";

export const getAllActiveCountries = async ()=> {
    const {data} = await api.get('/countries/active')
    return data
}

export const getAllActiveServices = async ()=> {
    const {data} = await api.get('/services/active')
    return data
}

export const getCountryServices = async (countryId) => {
    const { data } = await api.get(`/services/country/${countryId}`);
    return data;
};

export const getLiveServicePrice = async (countryId, serviceId) => {
    const { data } = await api.get(
        `/pricing/live/${countryId}/${serviceId}`
    );

    return data;
};