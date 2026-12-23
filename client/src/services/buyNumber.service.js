
import api from "../utils/axios";

export const getAllActiveCountries = async ()=> {
    const {data} = await api.get('/countries/active')
    return data
}