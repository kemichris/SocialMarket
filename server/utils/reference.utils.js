import { randomBytes } from 'node:crypto';

export const generateReference = (prefix = 'TXN') => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = randomBytes(6).toString('hex').toUpperCase();

    return `${prefix}-${timestamp}-${random}`;
};
