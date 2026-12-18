import ApiError from '../utils/apiError.utils.js';
import { hashToken } from '../utils/token.utils.js';
import { verifyCsrfToken } from '../utils/csrf.utils.js';

// Check that browser requests originate from the configured frontend.
export const verifyOrigin = (req, res, next) => {
    try {
        const allowedOrigin = new URL(process.env.CLIENT_URL).origin;
        const requestOrigin = req.headers.origin;

        if (!requestOrigin || requestOrigin !== allowedOrigin) {
            throw new ApiError(403, 'Invalid request origin.');
        }

        next();
    } catch (error) {
        if (error instanceof ApiError) {
            return next(error);
        }

        next(new ApiError(500, 'Origin validation configuration error.'));
    }
};

// Protect requests authenticated through cookies against CSRF.
export const protectCsrf = (req, res, next) => {
    try {
        // Safe HTTP methods do not modify application data.
        const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

        if (safeMethods.includes(req.method)) {
            return next();
        }

        // Validate the frontend origin first.
        const allowedOrigin = new URL(process.env.CLIENT_URL).origin;

        if (req.headers.origin !== allowedOrigin) {
            throw new ApiError(403, 'Invalid request origin.');
        }

        // Get the refresh token from its HttpOnly cookie.
        const refreshToken = req.cookies?.refreshToken;

        if (!refreshToken) {
            throw new ApiError(403, 'Refresh token required for CSRF validation.');
        }

        // Hash the refresh token to identify its session.
        const refreshTokenHash = hashToken(refreshToken);

        // Read the CSRF token from the custom request header.
        const csrfToken = req.headers['x-csrf-token'];

        // Verify that the CSRF token belongs to this session.
        if (!verifyCsrfToken(csrfToken, refreshTokenHash)) {
            throw new ApiError(403, 'Invalid or missing CSRF token.');
        }

        next();
    } catch (error) {
        if (error instanceof ApiError) {
            return next(error);
        }

        next(error);
    }
};
