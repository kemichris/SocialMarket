import express from "express";
import * as authControllers from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import * as authValidators from "../validators/auth.validator.js";

const router = express.Router();

router.post(
  "/register",
  validate(authValidators.registerSchema),
  authControllers.register,
);

router.post(
  "/login",
  validate(authValidators.loginSchema),
  authControllers.login,
);

router.post('/refresh-token', authControllers.refreshSession);

router.post('/logout', authControllers.logout);

router.get(
  '/email-verification-status',
  validate(authValidators.resendVerificationCodeSchema, 'query'),
  authControllers.getEmailVerificationStatus
)

router.post(
  "/verify-email",
  validate(authValidators.verifyEmailSchema),
  authControllers.verifyEmail,
);
router.post(
  "/resend-verification-code",
  validate(authValidators.resendVerificationCodeSchema),
  authControllers.resendVerificationCode,
);

router.post(
  "/forgot-password",
  validate(authValidators.forgotPasswordSchema),
  authControllers.forgotPassword,
);
router.post(
  "/verify-reset-code",
  validate(authValidators.verifyResetCodeSchema),
  authControllers.verifyResetCode,
);
router.put(
  "/reset-password",
  validate(authValidators.resetPasswordSchema),
  authControllers.resetPassword,
);

export default router;
