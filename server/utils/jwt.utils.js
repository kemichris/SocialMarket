import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';

export const generateAccessToken = (payload) => {
  return jwt.sign(
    {
      id: payload.id,
      role: payload.role,
      tokenType: 'access',
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    },
  );
};

export const verifyAccessToken = (token) => {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  if (decoded.tokenType !== 'access') {
    throw new Error('Invalid access token.');
  }

  return decoded;
};

export const generateResetToken = (payload) => {
  const jti = randomUUID();

  const token = jwt.sign(
    {
      id: payload.id,
      purpose: 'password-reset',
      tokenType: 'password-reset',
      jti,
    },
    process.env.RESET_PASSWORD_SECRET,
    { expiresIn: '10m' },
  );

  return { token, jti };
};

export const verifyResetToken = (token) => {
  const decoded = jwt.verify(token, process.env.RESET_PASSWORD_SECRET);

  if (
    decoded.tokenType !== 'password-reset' ||
    decoded.purpose !== 'password-reset' ||
    typeof decoded.jti !== 'string'
  ) {
    throw new Error('Invalid password reset token.');
  }

  return decoded;
};
