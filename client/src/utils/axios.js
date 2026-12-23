import axios from 'axios';

import config from './config';
import toast from 'react-hot-toast';

const api = axios.create({
    baseURL: config.API_BASE_URL,
    withCredentials: true,
});

// Keep the CSRF token in memory.
let csrfToken = null;

export const setCsrfToken = (token) => {
    csrfToken = token;
};

// Restore the CSRF token when the application starts.
export const initializeCsrfToken = async () => {
    try {
        const { data } = await api.post('/auth/csrf-token');
        setCsrfToken(data.data.csrfToken);
    } catch (error) {
        setCsrfToken(null);
        throw error;
    }
};

let isRefreshing = false;

let failedQueue = [];

const processQueue = (error = null) => {
    failedQueue.forEach((request) => {
        if (error) {
            request.reject(error);
        } else {
            request.resolve();
        }
    });

    failedQueue = [];
};

// Attach CSRF token to requests that modify data.
api.interceptors.request.use((request) => {
    const method = request.method?.toUpperCase();
    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (!safeMethods.includes(method || '') && csrfToken) {
        request.headers.set('X-CSRF-Token', csrfToken);
    }

    return request;
});

// Handle authentication errors.
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest.url?.includes('/auth/login') &&
            !originalRequest.url?.includes('/auth/refresh-token') &&
            !originalRequest.url?.includes('/auth/logout') &&
            !originalRequest.url?.includes('/auth/csrf-token') &&
            !originalRequest.headers.get('X-Retry')
        ) {
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({
                        resolve: () => resolve(api(originalRequest)),
                        reject,
                    });
                });
            }

            isRefreshing = true;
            originalRequest.headers.set('X-Retry', 'true');

            try {
                const response = await api.post('/auth/refresh-token');

                // Update CSRF token before retrying requests.
                setCsrfToken(response.data.data.csrfToken);

                processQueue();

                return api(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError);
                setCsrfToken(null);

                toast.error('Your session has expired. Please log in again.');
                window.location.href = '/login';

                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    },
);

export default api;
