import axios from 'axios';
export const getApiErrorMessage = (error, fallback = 'Something went wrong. Please try again.') => {
    if (axios.isAxiosError(error)) {
        return (error.response?.data?.message ||
            error.response?.data?.error ||
            error.message ||
            fallback);
    }
    if (error instanceof Error) {
        return error.message;
    }
    return fallback;
};
