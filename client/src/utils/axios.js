
import axios from 'axios';

import config from './config';
import toast from 'react-hot-toast';

const api = axios.create({
    baseURL: config.API_BASE_URL,
    withCredentials: true,
});

// ======================================================
// CSRF TOKEN MANAGEMENT
// ======================================================

// Keep the CSRF token in JavaScript memory.
// It is intentionally not stored in localStorage or sessionStorage.
let csrfToken = null;

// Update the in-memory CSRF token.
export const setCsrfToken = (token) => {
    csrfToken = token;
};

// Restore the CSRF token when the application starts.
// The backend validates the existing refresh-token cookie
// and returns a new CSRF token without rotating the session.
export const initializeCsrfToken = async () => {
    try {
        const { data } = await api.post('/auth/csrf-token');
        setCsrfToken(data.data.csrfToken);
    } catch (error) {
        setCsrfToken(null);
        throw error;
    }
};

// ======================================================
// SERVER CONNECTION ERROR HANDLING
// ======================================================

// Redirect users to a standalone page when the backend
// cannot be reached or reports a server-side failure.
const redirectToServerError = () => {
    if (window.location.pathname !== '/server-error') {
        // Save the exact page the user was visiting.
        const currentUrl =
            window.location.pathname +
            window.location.search +
            window.location.hash;

        sessionStorage.setItem('previousPage', currentUrl);

        window.location.replace('/server-error');
    }
};

// These HTTP statuses indicate that the server is
// unavailable or unable to process the request.
const serverErrorStatuses = [502, 503, 504];

// ======================================================
// TOKEN REFRESH QUEUE
// ======================================================

// Prevent multiple refresh requests from running simultaneously.
let isRefreshing = false;

// Hold requests that receive 401 while another refresh is running.
let failedQueue = [];

// Resolve or reject all queued requests after refresh completes.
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

// ======================================================
// REQUEST INTERCEPTOR
// ======================================================

// Attach the CSRF token to requests that modify server data.
// GET, HEAD and OPTIONS requests do not require the CSRF header.
api.interceptors.request.use((request) => {
    const method = request.method?.toUpperCase();
    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (!safeMethods.includes(method || '') && csrfToken) {
        request.headers.set('X-CSRF-Token', csrfToken);
    }

    return request;
});

// ======================================================
// RESPONSE INTERCEPTOR
// ======================================================

api.interceptors.response.use(
    (response) => response,

    async (error) => {
        const originalRequest = error.config;

        // CSRF initialization is optional for public pages.
        // Do not redirect users when this request fails.
        const isCsrfInitialization =
            originalRequest?.url?.includes('/auth/csrf-token');

        if (isCsrfInitialization) {
            setCsrfToken(null);
            return Promise.reject(error);
        }

        // --------------------------------------------------
        // 1. HANDLE NETWORK AND SERVER CONNECTION ERRORS
        // --------------------------------------------------

        // No response usually means the browser could not
        // receive a response from the backend.
        // Examples: internet disconnected, server down,
        // DNS failure or connection timeout.
        //
        // ERR_CANCELED is excluded because canceled requests
        // should not send users to the connection error page.
        if (
            !error.response &&
            error.code !== 'ERR_CANCELED' &&
            error.code !== 'ECONNABORTED'
        ) {
            redirectToServerError();
            return Promise.reject(error);
        }

        // Handle backend server errors.
        if (
            error.response &&
            serverErrorStatuses.includes(error.response.status)
        ) {
            redirectToServerError();
            return Promise.reject(error);
        }

        // --------------------------------------------------
        // 2. HANDLE ACCESS TOKEN EXPIRATION
        // --------------------------------------------------

        // Only attempt token refresh for eligible 401 responses.
        // Authentication endpoints are excluded to prevent
        // unnecessary or recursive refresh attempts.
        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest.url?.includes('/auth/login') &&
            !originalRequest.url?.includes('/auth/refresh-token') &&
            !originalRequest.url?.includes('/auth/logout') &&
            !originalRequest.url?.includes('/auth/csrf-token') &&
            !originalRequest.headers.get('X-Retry')
        ) {

            // If another request is already refreshing the token,
            // wait for it to finish before retrying this request.
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({
                        resolve: () => resolve(api(originalRequest)),
                        reject,
                    });
                });
            }

            isRefreshing = true;

            // Mark the original request to prevent an infinite
            // refresh loop if the retried request also returns 401.
            originalRequest.headers.set('X-Retry', 'true');

            try {
                // Ask the backend to rotate the refresh token.
                const response = await api.post('/auth/refresh-token');

                // Update the CSRF token returned by the backend.
                // The browser automatically receives the new
                // access and refresh cookies through Set-Cookie.
                setCsrfToken(response.data.data.csrfToken);

                // Allow queued requests to continue.
                processQueue();

                // Retry the original request with the new cookies
                // and updated CSRF token.
                
                return api(originalRequest);

            } catch (refreshError) {

                // Reject all requests waiting for token refresh.
                processQueue(refreshError);

                setCsrfToken(null);

                // If refresh failed because the server is unavailable,
                // show the connection error page instead of login.
                if (
                    !refreshError.response &&
                    refreshError.code !== 'ERR_CANCELED' &&
                    refreshError.code !== 'ECONNABORTED'
                ) {
                    redirectToServerError();
                } else if (
                    refreshError.response &&
                    serverErrorStatuses.includes(refreshError.response.status)
                ) {
                    redirectToServerError();
                } else {
                    // Otherwise, the refresh session is likely expired
                    // or invalid. Ask the user to authenticate again.
                    toast.error(
                        'Your session has expired. Please log in again.'
                    );

                    window.location.replace('/login');
                }

                return Promise.reject(refreshError);

            } finally {
                // Allow future requests to attempt token refresh.
                isRefreshing = false;
            }
        }

        // --------------------------------------------------
        // 3. RETURN OTHER ERRORS TO THEIR CALLING COMPONENTS
        // --------------------------------------------------

        // Validation errors, permission errors and other
        // application errors are handled by their respective
        // services or components.
        
        return Promise.reject(error);
    }
);

export default api;
