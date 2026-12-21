import { User, Role, RefreshToken } from '../prisma/model.js';
import { db } from '../prisma/db.js';
import { hashPassword, comparePassword } from '../utils/password.utils.js';
import generateCode from '../utils/generateCode.utils.js';
import {
  sendVerificationEmail,
  sendPasswordResetMail,
} from './email.service.js';
import ApiError from '../utils/apiError.utils.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  generateResetToken,
  verifyResetToken,
} from '../utils/jwt.utils.js';

import { generateCsrfToken } from '../utils/csrf.utils.js';


import { hashToken } from '../utils/token.utils.js';

// Register

export const register = async (userData) => {
    const { username, email, password } = userData;

    const [existingEmail, existingUsername] = await Promise.all([
        User.where({ email }).first(),
        User.where({ username }).first(),
    ]);

    if (existingEmail) {
        throw new ApiError(409, 'Email already exists.');
    }

    if (existingUsername) {
        throw new ApiError(409, 'User name already exists.');
    }

    const userRole = await Role.where({ name: 'user' }).first();

    if (!userRole) {
        throw new ApiError(500, 'Default user role not found.');
    }

    const hashedPassword = await hashPassword(password);
    const verificationCode = generateCode();

    // Create user and wallet atomically.
    const user = await db.transaction(async (tx) => {
        const newUser = await tx.orm.public.User.create({
            username,
            email,
            password: hashedPassword,
            roleId: userRole.id,
            emailVerificationCode: verificationCode,
            emailVerificationExpiresAt: new Date(
                Date.now() + 10 * 60 * 1000
            ).toISOString(),
            emailVerificationLastSent: new Date().toISOString(),
        });

        await tx.orm.public.Wallet.create({
            userId: newUser.id,
        });

        return newUser;
    });

    // Send verification email after successful database transaction.
    sendVerificationEmail({
        email: user.email,
        username: user.username,
        verificationCode,
    }).catch((error) => {
        console.error('Failed to send verification email:', error);
    });

    return {
        id: user.id,
        username: user.username,
        email: user.email,
    };
};


// Login
export const login = async (userData, ipAddress) => {
  const { email, password } = userData;

  const user = await User.where({ email }).include('role').first();

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (!user.emailVerified) {
    try {
      await resendVerificationCode(user.email);
    } catch (error) {
      if (error.statusCode !== 429) {
        throw error;
      }
    }

    throw new ApiError(403, 'Email verification required.');
  }

  await User.where({ id: user.id }).update({
    lastLoginAt: new Date(),
    lastLoginIp: ipAddress,
  });

  const accessToken = generateAccessToken({
    id: user.id,
    role: user.role.name,
  });

  const refreshToken = generateRefreshToken({
    id: user.id,
  });

  await RefreshToken.create({
    tokenHash: hashToken(refreshToken),
    userId: user.id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role.name,
    },
  };
};

// Refresh session
export const refreshSession = async (refreshToken) => {
    if (!refreshToken) {
        throw new ApiError(401, 'Refresh token required.');
    }

    // Verify the refresh token's signature, expiration and token type.
    let decoded;

    try {
        decoded = verifyRefreshToken(refreshToken);
    } catch {
        throw new ApiError(401, 'Invalid or expired refresh token.');
    }

    // Hash the received token to find its database record.
    const tokenHash = hashToken(refreshToken);

    // Rotate the refresh token inside a database transaction.
    const tokens = await db.transaction(async (tx) => {

        // Find the existing refresh-token record.
        const storedToken = await tx.orm.public.RefreshToken
            .where({ tokenHash })
            .first();

        // Reject missing, revoked, expired or mismatched tokens.
        if (
            !storedToken ||
            storedToken.revokedAt ||
            new Date(storedToken.expiresAt).getTime() <= Date.now() ||
            storedToken.userId !== decoded.id
        ) {
            throw new ApiError(
                401,
                'Invalid, expired, or revoked refresh token.'
            );
        }

        // Retrieve the user and their current role.
        const user = await tx.orm.public.User
            .where({ id: decoded.id })
            .include('role')
            .first();

        if (!user || !user.role) {
            throw new ApiError(401, 'User not found.');
        }

        // Generate replacement tokens.
        const accessToken = generateAccessToken({
            id: user.id,
            role: user.role.name,
        });

        const newRefreshToken = generateRefreshToken({
            id: user.id,
        });

        // Hash the replacement refresh token before storing it.
        const newTokenHash = hashToken(newRefreshToken);

        const expiresAt = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        );

        // Revoke the old token only if it hasn't already been revoked.
        const updatedToken = await tx.orm.public.RefreshToken
            .where({
                id: storedToken.id,
                revokedAt: null,
            })
            .update({
                revokedAt: new Date(),
            });

        // Reject reuse if another request has already consumed the token.
        if (!updatedToken) {
            throw new ApiError(
                401,
                'Refresh token has already been used.'
            );
        }

        // Store the replacement refresh-token hash.
        await tx.orm.public.RefreshToken.create({
            tokenHash: newTokenHash,
            userId: user.id,
            expiresAt,
        });

        // Return the new tokens after the transaction succeeds.
        return {
            accessToken,
            refreshToken: newRefreshToken,
        };
    });

    return tokens;
};


// Generate CSRF token for an existing session
export const getSessionCsrfToken = async (refreshToken) => {
    if (!refreshToken) {
        throw new ApiError(401, 'Refresh token required.');
    }

    let decoded;

    try {
        decoded = verifyRefreshToken(refreshToken);
    } catch {
        throw new ApiError(401, 'Invalid or expired refresh token.');
    }

    const tokenHash = hashToken(refreshToken);

    const storedToken = await db.orm.public.RefreshToken
        .where({ tokenHash })
        .first();

    if (
        !storedToken ||
        storedToken.revokedAt ||
        new Date(storedToken.expiresAt).getTime() <= Date.now() ||
        storedToken.userId !== decoded.id
    ) {
        throw new ApiError(401, 'Invalid, expired, or revoked refresh token.');
    }

    return generateCsrfToken(tokenHash);
};


// Logout
export const logout = async (refreshToken) => {
  // If the browser has no refresh token, there is nothing to revoke.
  if (!refreshToken) return;

  // Hash the token because only its hash is stored in the database.
  const tokenHash = hashToken(refreshToken);

  // Revoke the matching refresh-token session.
  await RefreshToken.where({ tokenHash }).update({
    revokedAt: new Date(),
  });
};

// Check email verification status
export const getEmailVerificationStatus = async (email) => {

  const user = await User.where({ email }).first();

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user.emailVerified
};

export const verifyEmail = async (emailData) => {
  const { email, verificationCode } = emailData;

  if (!email || !verificationCode) {
    throw new ApiError(400, 'Email and verification code are required');
  }

  const user = await User.where({ email }).first();

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  if (user.emailVerified) {
    throw new ApiError(400, 'Email is already verified');
  }

  // Check expiry
  if (
    !user.emailVerificationExpiresAt ||
    new Date(user.emailVerificationExpiresAt).getTime() < Date.now()
  ) {
    throw new ApiError(400, 'Verification code has expired');
  }

  // Check code match
  if (user.emailVerificationCode !== verificationCode) {
    throw new ApiError(400, 'Invalid verification code');
  }

  // Verify email
  await User.where({ email }).update({
    emailVerified: true,
    emailVerificationCode: null,
    emailVerificationExpiresAt: null,
  });
};

// RESEND EMAIL VERIFICATION CODE
export const resendVerificationCode = async (email) => {
  if (!email) {
    throw new ApiError(400, 'Email is required');
  }

  const user = await User.where({ email }).first();

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  if (user.emailVerified) {
    throw new ApiError(400, 'Email is already verified');
  }

  // Prevent spam requests
  if (user.emailVerificationLastSent) {
    const secondsSinceLastRequest =
      (Date.now() - new Date(user.emailVerificationLastSent).getTime()) / 1000;

    if (secondsSinceLastRequest < 60) {
      const remaining = Math.ceil(60 - secondsSinceLastRequest);

      throw new ApiError(
        429,
        `Please wait ${remaining} seconds before requesting another code`,
      );
    }
  }

  const verificationCode = generateCode();

  await User.where({ id: user.id }).update({
    emailVerificationCode: verificationCode,
    emailVerificationExpiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    emailVerificationLastSent: new Date(),
  });

  await sendVerificationEmail({
    email: user.email,
    username: user.username,
    verificationCode,
  });
};

// Forgot password
export const forgotPassword = async (email) => {
  if (!email) {
    throw new ApiError(400, 'Email is required.');
  }

  const user = await User.where({ email }).first();

  if (!user) {
    return;
  }

  if (!user.emailVerified) {
    throw new ApiError(
      403,
      'Please verify your email before resetting your password.',
    );
  }

  if (user.passwordResetLastSent) {
    const elapsed = Date.now() - new Date(user.passwordResetLastSent).getTime();

    if (elapsed < 60 * 1000) {
      throw new ApiError(
        429,
        'Please wait before requesting another reset code.',
      );
    }
  }

  const resetCode = generateCode();

  await User.where({ id: user.id }).update({
    passwordResetCode: resetCode,
    passwordResetExpiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    passwordResetLastSent: new Date().toISOString()
  });

  await sendPasswordResetMail(user.email, user.username, resetCode);
};

// Verify reset code
export const verifyResetCode = async (email, code) => {
  if (!email || !code) {
    throw new ApiError(400, 'Email and verification code are required.');
  }

  const user = await User.where({ email }).first();

  if (
    !user ||
    !user.passwordResetCode ||
    !user.passwordResetExpiresAt ||
    Date.now() > new Date(user.passwordResetExpiresAt).getTime() ||
    user.passwordResetCode !== code
  ) {
    throw new ApiError(400, 'Invalid or expired verification code.');
  }

  // Generate a reset token and its unique identifier.
  const { token, jti } = generateResetToken({
    id: user.id,
  });

  // Consume the email code and store the active reset token ID.
  await User.where({ id: user.id }).update({
    passwordResetCode: null,
    passwordResetExpiresAt: null,
    passwordResetTokenId: jti,
  });

  return {
    resetToken: token,
  };
};

// Reset password
export const resetPassword = async (resetToken, newPassword) => {
  if (!resetToken || !newPassword) {
    throw new ApiError(400, 'Reset token and new password are required.');
  }

  let decoded;

  try {
    decoded = verifyResetToken(resetToken);
  } catch {
    throw new ApiError(401, 'Invalid or expired reset token.');
  }

  if (
    decoded.purpose !== 'password-reset' ||
    decoded.tokenType !== 'password-reset' ||
    !decoded.jti
  ) {
    throw new ApiError(401, 'Invalid password reset token.');
  }

  const user = await User.where({ id: decoded.id }).first();

  if (!user || user.passwordResetTokenId !== decoded.jti) {
    throw new ApiError(401, 'Invalid, expired, or already-used reset token.');
  }

  const hashedPassword = await hashPassword(newPassword);

  // Atomically verify and consume the token.
  const updatedUser = await User.where({
    id: user.id,
    passwordResetTokenId: decoded.jti,
  }).update({
    password: hashedPassword,
    passwordResetTokenId: null,
    passwordResetCode: null,
    passwordResetExpiresAt: null,
    passwordResetLastSent: null,
  });

  // Reject the request if the token was already consumed.
  if (!updatedUser) {
    throw new ApiError(401, 'Invalid, expired, or already-used reset token.');
  }
  return true;
};
