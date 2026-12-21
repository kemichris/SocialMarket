import {
    createCipheriv,
    createDecipheriv,
    randomBytes,
} from 'node:crypto';

import ApiError from './apiError.utils.js';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;

// Load the encryption key from the environment.
// The key must be exactly 32 bytes, represented as 64 hexadecimal characters.
const getEncryptionKey = () => {
    const key = process.env.SUPPLIER_ENCRYPTION_KEY;

    if (!key || !/^[a-fA-F0-9]{64}$/.test(key)) {
        throw new ApiError(
            500,
            'Supplier encryption is not configured correctly.'
        );
    }

    return Buffer.from(key, 'hex');
};

// Encrypt a supplier credential.
export const encryptCredential = (value) => {
    if (typeof value !== 'string' || !value.trim()) {
        throw new ApiError(400, 'A valid credential is required.');
    }

    try {
        const key = getEncryptionKey();
        const iv = randomBytes(IV_LENGTH);

        const cipher = createCipheriv(ALGORITHM, key, iv);

        let encrypted = cipher.update(value, 'utf8', 'base64url');
        encrypted += cipher.final('base64url');

        const authTag = cipher.getAuthTag();

        // Store version, IV, authentication tag and encrypted data together.
        return [
            'v1',
            iv.toString('base64url'),
            authTag.toString('base64url'),
            encrypted,
        ].join(':');
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(500, 'Unable to encrypt supplier credential.');
    }
};

// Decrypt a supplier credential for internal backend use.
export const decryptCredential = (encryptedValue) => {
    if (typeof encryptedValue !== 'string' || !encryptedValue) {
        throw new ApiError(500, 'Supplier credential is unavailable.');
    }

    try {
        const parts = encryptedValue.split(':');

        if (parts.length !== 4 || parts[0] !== 'v1') {
            throw new Error('Invalid encrypted credential format.');
        }

        const [, ivValue, authTagValue, encrypted] = parts;

        const iv = Buffer.from(ivValue, 'base64url');
        const authTag = Buffer.from(authTagValue, 'base64url');

        if (
            iv.length !== IV_LENGTH ||
            authTag.length !== AUTH_TAG_LENGTH ||
            !encrypted
        ) {
            throw new Error('Invalid encrypted credential data.');
        }

        const key = getEncryptionKey();

        const decipher = createDecipheriv(ALGORITHM, key, iv);
        decipher.setAuthTag(authTag);

        let decrypted = decipher.update(encrypted, 'base64url', 'utf8');
        decrypted += decipher.final('utf8');

        return decrypted;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(
            500,
            'Unable to decrypt supplier credential. Check the encryption key.'
        );
    }
};
