import * as authServices from '../services/auth.service.js';

// Register
export const register = async (req, res, next) => {
  try {
    const userData = req.validatedData; // Use validated data from middleware
    const registered = await authServices.register(userData);

    return res.status(201).json({
      success: true,
      message: 'Registration successfull',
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

    // Shared security settings for both authentication cookies.
    const cookieOptions = {
      httpOnly: true, // Prevents JavaScript from reading the cookie.
      secure: true,   // Sends the cookie only over HTTPS.
      sameSite: 'none', // Allows cookies in cross-site requests.
    };

    // Store the short-lived access token in the browser.
    res.cookie('accessToken', result.accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000, // 15 minutes, expressed in milliseconds.
    });

    // Store the longer-lived refresh token in the browser.
    res.cookie('refreshToken', result.refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds.
    });

    // Return user information without exposing either token in JSON.
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: result.user,
      },
    });

  } catch (error) {
    next(error);
  }
};

// Refresh session
export const refreshSession = async (req, res, next) => {
    try {
        // Read the refresh token from the HttpOnly cookie.
        const refreshToken = req.cookies.refreshToken;

        // Ask the service to validate and rotate the token.
        const result = await authServices.refreshSession(refreshToken);

        // Cookie settings must match the login cookies.
        const cookieOptions = {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            path: '/',
        };

        // Replace the old access token.
        res.cookie('accessToken', result.accessToken, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000,
        });

        // Replace the old refresh token.
        res.cookie('refreshToken', result.refreshToken, {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: 'Session refreshed successfully.',
        });
    } catch (error) {
        next(error);
    }
};

// Logout
export const logout = async (req, res, next) => {
    try {
        // Get the refresh token from the HttpOnly cookie.
        const refreshToken = req.cookies.refreshToken;

        // Clear both cookies from the browser.
        // These options must match the original cookie settings.
        const cookieOptions = {
            httpOnly: true,
            secure: true,
            sameSite: 'none',
            path: '/',
        };

        res.clearCookie('accessToken', cookieOptions);
        res.clearCookie('refreshToken', cookieOptions);

        // Revoke the refresh token in the database.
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
    const emailVerified = await authServices.getEmailVerificationStatus(email)

    res.status(200).json({
      success: true,
      data: {
        emailVerified
      }
    })
  } catch (error) {
    next(error)
  }
}

export const verifyEmail = async (req, res, next) => {
  try {
    const emailData = req.validatedData; // Use validated data from middleware
    await authServices.verifyEmail(emailData);

    res.status(200).json({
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
    const { email } = req.validatedData; // Use validated data from middleware
    await authServices.resendVerificationCode(email);

    res.status(200).json({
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
    const { email } = req.validatedData; // Use validated data from middleware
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
    const { email, code } = req.validatedData; // Use validated data from middleware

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
