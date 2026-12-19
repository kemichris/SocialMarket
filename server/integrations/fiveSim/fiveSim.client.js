
import axios from 'axios';

const fiveSimClient = axios.create({
    baseURL: process.env.FIVESIM_BASE_URL,
    headers: {
        Authorization: `Bearer ${process.env.FIVESIM_API_KEY}`,
        Accept: 'application/json',
    },
    timeout: 15000,
});

export default fiveSimClient;
