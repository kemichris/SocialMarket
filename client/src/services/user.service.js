import api from "../utils/axios";
export const getUserDashboard = async () => {
    const { data } = await api.get('/user/dashboard');
    return data;
};
