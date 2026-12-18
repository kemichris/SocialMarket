import express from 'express';
import * as authControllers from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import * as authValidators from '../validators/auth.validator.js';

const router = express.Router();

// Registration: validate the request origin.
router.post(
    '/register',
    verifyOrigin,
    validate(authValidators.registerSchema),
    authControllers.register,
);

// Login: origin validation, but no existing CSRF token is required.
router.post(
    '/login',
    verifyOrigin,
    validate(authValidators.loginSchema),
    authControllers.login,
);

// Refresh: requires the session-bound CSRF token.
router.post(
    '/refresh-token',
    protectCsrf,
    authControllers.refreshSession,
);

router.post('/csrf-token', verifyOrigin, authControllers.getSessionCsrfToken);

// Logout: requires the session-bound CSRF token.
router.post(
    '/logout',
    protectCsrf,
    authControllers.logout,
);

router.get(
    '/email-verification-status',
    validate(authValidators.resendVerificationCodeSchema, 'query'),
    authControllers.getEmailVerificationStatus
);

router.post(
    '/verify-email',
    verifyOrigin,
    validate(authValidators.verifyEmailSchema),
    authControllers.verifyEmail,
);

router.post(
    '/resend-verification-code',
    verifyOrigin,
    validate(authValidators.resendVerificationCodeSchema),
    authControllers.resendVerificationCode,
);

router.post(
    '/forgot-password',
    verifyOrigin,
    validate(authValidators.forgotPasswordSchema),
    authControllers.forgotPassword,
);

router.post(
    '/verify-reset-code',
    verifyOrigin,
    validate(authValidators.verifyResetCodeSchema),
    authControllers.verifyResetCode,
);

router.put(
    '/reset-password',
    verifyOrigin,
    validate(authValidators.resetPasswordSchema),
    authControllers.resetPassword,
);

export default router;
