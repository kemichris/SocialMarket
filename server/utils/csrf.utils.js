
import { createHmac, randomBytes, timingSafeEqual } from 'crypto';

// Generate a CSRF token tied to the refresh-token hash.
export const generateCsrfToken = (refreshTokenHash) => {
    if (!process.env.CSRF_SECRET || !refreshTokenHash) {
        throw new Error('CSRF configuration or session hash is missing.');
    }

    const nonce = randomBytes(32).toString('hex');

    const signature = createHmac('sha256', process.env.CSRF_SECRET)
        .update(`${refreshTokenHash}:${nonce}`)
        .digest('hex');

    return `${nonce}.${signature}`;
};

// Verify the CSRF token against the current refresh-token hash.
export const verifyCsrfToken = (csrfToken, refreshTokenHash) => {
    if (
        typeof csrfToken !== 'string' ||
        typeof refreshTokenHash !== 'string' ||
        !process.env.CSRF_SECRET
    ) {
        return false;
    }

    const parts = csrfToken.split('.');

    if (parts.length !== 2) return false;

    const [nonce, signature] = parts;

    if (
        !/^[a-f0-9]{64}$/.test(nonce) ||
        !/^[a-f0-9]{64}$/.test(signature)
    ) {
        return false;
    }

    const expectedSignature = createHmac('sha256', process.env.CSRF_SECRET)
        .update(`${refreshTokenHash}:${nonce}`)
        .digest('hex');

    const actual = Buffer.from(signature, 'hex');
    const expected = Buffer.from(expectedSignature, 'hex');

    return timingSafeEqual(actual, expected);
};
