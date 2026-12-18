
import * as authServices from '../services/auth.service.js';
import { generateCsrfToken } from '../utils/csrf.utils.js';
import { hashToken } from '../utils/token.utils.js';

// Register
export const register = async (req, res, next) => {
  try {
    const userData = req.validatedData;
    const registered = await authServices.register(userData);

    return res.status(201).json({
      success: true,
      message: 'Registration successful.',
      data: registered,
    });
  } catch (error) {
    next(error);
  }
};

// Login
export const login = async (req, res, next) => {
  try {
    const ipAddress = req.ip;
    const userData = req.validatedData;

    const result = await authServices.login(userData, ipAddress);

    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
    };

    res.cookie('accessToken', result.accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('refreshToken', result.refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const csrfToken = generateCsrfToken(
      hashToken(result.refreshToken)
    );

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: {
        user: result.user,
        csrfToken,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Refresh session
export const refreshSession = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const result = await authServices.refreshSession(refreshToken);

    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
    };

    res.cookie('accessToken', result.accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie('refreshToken', result.refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const csrfToken = generateCsrfToken(
      hashToken(result.refreshToken)
    );

    return res.status(200).json({
      success: true,
      message: 'Session refreshed successfully.',
      data: {
        csrfToken,
      },
    });
  } catch (error) {
    next(error);
  }
};


// Get CSRF token for an existing session
export const getSessionCsrfToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const csrfToken = await authServices.getSessionCsrfToken(refreshToken);

    return res.status(200).json({
      success: true,
      message: 'CSRF token generated.',
      data: {
        csrfToken,
      },
    });
  } catch (error) {
    next(error);
  }
};


// Logout
export const logout = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const cookieOptions = {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      path: '/',
    };

    res.clearCookie('accessToken', cookieOptions);
    res.clearCookie('refreshToken', cookieOptions);

    await authServices.logout(refreshToken);

    return res.status(200).json({
      success: true,
      message: 'Logout successful.',
    });
  } catch (error) {
    next(error);
  }
};

export const getEmailVerificationStatus = async (req, res, next) => {
  try {
    const { email } = req.validatedData;
    const emailVerified = await authServices.getEmailVerificationStatus(email);

    return res.status(200).json({
      success: true,
      data: {
        emailVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    const emailData = req.validatedData;
    await authServices.verifyEmail(emailData);

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully.',
    });
  } catch (error) {
    next(error);
  }
};

// Resend verification code
export const resendVerificationCode = async (req, res, next) => {
  try {
    const { email } = req.validatedData;
    await authServices.resendVerificationCode(email);

    return res.status(200).json({
      success: true,
      message: 'A new verification code has been sent to your email.',
    });
  } catch (error) {
    next(error);
  }
};

// Forgot password
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.validatedData;
    await authServices.forgotPassword(email);

    return res.status(200).json({
      success: true,
      message:
        'If an account with that email exists, a reset code has been sent.',
    });
  } catch (error) {
    next(error);
  }
};

// Verify reset code
export const verifyResetCode = async (req, res, next) => {
  try {
    const { email, code } = req.validatedData;

    const result = await authServices.verifyResetCode(email, code);

    return res.status(200).json({
      success: true,
      message: 'Verification successful.',
      resetToken: result.resetToken,
    });
  } catch (error) {
    next(error);
  }
};

// Reset password
export const resetPassword = async (req, res, next) => {
  try {
    const { newPassword } = req.validatedData;
    const resetToken = req.headers.authorization?.split(' ')[1];

    await authServices.resetPassword(resetToken, newPassword);

    return res.status(200).json({
      success: true,
      message: 'Password reset successful.',
    });
  } catch (error) {
    next(error);
  }
};
