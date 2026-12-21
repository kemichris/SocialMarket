import fiveSimClient from "./integrations/fiveSim/fiveSim.client.js";

try {
    const response = await fiveSimClient.get('/user/profile');

    console.log('5SIM connection successful.');
    console.log('User profile retrieved:', Boolean(response.data));
} catch (error) {
    console.error(
        '5SIM connection failed:',
        error.response?.status,
        error.response?.data || error.message
    );
}