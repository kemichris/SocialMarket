import { Supplier } from '../prisma/model.js';
import ApiError from '../utils/apiError.utils.js';

import { encryptCredential, decryptCredential } from '../utils/encryption.utils.js';
import { centsToUsd } from '../utils/money.utils.js';

// Supported supplier statuses.
const SUPPLIER_STATUSES = [
    'ACTIVE',
    'INACTIVE',
    'MAINTENANCE',
    'SUSPENDED',
];

// Fields administrators are allowed to update.
const ALLOWED_UPDATE_FIELDS = [
    'name',
    'slug',
    'apiBaseUrl',
    'currency',
];

// Remove encrypted credentials from supplier API responses.
const sanitizeSupplier = (supplier) => {
    if (!supplier) return supplier;

    const {
        apiKeyEncrypted,
        apiSecretEncrypted,
        ...safeSupplier
    } = supplier;

    return {
        ...safeSupplier,
        balance: safeSupplier.balance == null
            ? '0.00'
            : centsToUsd(safeSupplier.balance),
    };
};

// Create a supplier.
export const createSupplier = async (data) => {
    // Check whether another supplier already uses this slug.
    const existingSupplier = await Supplier
        .where({ slug: data.slug })
        .first();

    if (existingSupplier) {
        throw new ApiError(
            409,
            'A supplier with this slug already exists.'
        );
    }

    // Create the supplier with default currency and status.
    const supplier = await Supplier.create({
        name: data.name,
        slug: data.slug,
        apiBaseUrl: data.apiBaseUrl,
        currency: data.currency || 'USD',
        status: 'ACTIVE',
    });

    return sanitizeSupplier(supplier);
};

// Retrieve all suppliers with pagination.
export const getSuppliers = async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;

    const [suppliers, countResult] = await Promise.all([
        Supplier
            .orderBy((supplier) => supplier.createdAt.desc())
            .offset(offset)
            .limit(limit)
            .all(),

        Supplier.aggregate((aggregate) => ({
            total: aggregate.count(),
        })),
    ]);

    const total = countResult.total;

    return {
        suppliers: suppliers.map(sanitizeSupplier),
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// Retrieve a supplier by ID.
export const getSupplierById = async (id) => {
    const supplier = await Supplier
        .where({ id })
        .first();

    if (!supplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    return sanitizeSupplier(supplier);
};

// Update supplier details.
export const updateSupplier = async (id, data) => {
    const existingSupplier = await Supplier
        .where({ id })
        .first();

    if (!existingSupplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    // Only allow explicitly approved supplier fields to be updated.
    const updateData = {};

    for (const field of ALLOWED_UPDATE_FIELDS) {
        if (data[field] !== undefined) {
            updateData[field] = data[field];
        }
    }

    if (Object.keys(updateData).length === 0) {
        throw new ApiError(
            400,
            'Provide at least one valid field to update.'
        );
    }

    // Prevent duplicate supplier slugs.
    if (
        updateData.slug &&
        updateData.slug !== existingSupplier.slug
    ) {
        const slugExists = await Supplier
            .where({ slug: updateData.slug })
            .first();

        if (slugExists) {
            throw new ApiError(
                409,
                'A supplier with this slug already exists.'
            );
        }
    }

    const updatedSupplier = await Supplier
        .where({ id })
        .update(updateData);

    if (!updatedSupplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    return sanitizeSupplier(updatedSupplier);
};


// Save or update encrypted supplier credentials.
export const updateSupplierCredentials = async (id, data) => {
    const existingSupplier = await Supplier
        .where({ id })
        .first();

    if (!existingSupplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    const credentials = {};

    // Encrypt only credentials supplied in this request.
    // An omitted field retains its existing encrypted value.
    if (data.apiKey !== undefined) {
        credentials.apiKeyEncrypted = encryptCredential(data.apiKey);
    }

    if (data.apiSecret !== undefined) {
        credentials.apiSecretEncrypted = encryptCredential(data.apiSecret);
    }

    if (Object.keys(credentials).length === 0) {
        throw new ApiError(400, 'Provide at least one credential.');
    }

    const updatedSupplier = await Supplier
        .where({ id })
        .update(credentials);

    if (!updatedSupplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    return sanitizeSupplier(updatedSupplier);
};

// Retrieve decrypted credentials for internal supplier integrations.
// Do not expose this function through a public or admin response.
export const getSupplierCredentials = async (id) => {
    const supplier = await Supplier
        .where({ id })
        .first();

    if (!supplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    return {
        apiKey: supplier.apiKeyEncrypted
            ? decryptCredential(supplier.apiKeyEncrypted)
            : null,

        apiSecret: supplier.apiSecretEncrypted
            ? decryptCredential(supplier.apiSecretEncrypted)
            : null,
    };
};


// Change a supplier's operational status.
export const changeSupplierStatus = async (id, status) => {
    const existingSupplier = await Supplier
        .where({ id })
        .first();

    if (!existingSupplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    if (!SUPPLIER_STATUSES.includes(status)) {
        throw new ApiError(400, 'Invalid supplier status.');
    }

    if (existingSupplier.status === status) {
        throw new ApiError(
            400,
            `Supplier is already ${status.toLowerCase()}.`
        );
    }

    const updatedSupplier = await Supplier
        .where({ id })
        .update({ status });

    if (!updatedSupplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    return sanitizeSupplier(updatedSupplier);
};


// Delete supplier
export const deleteSupplier = async (id) => {
    const existingSupplier = await Supplier
        .where({ id })
        .first();

    if (!existingSupplier) {
        throw new ApiError(404, 'Supplier not found.');
    }

    await Supplier
        .where({ id })
        .delete();


}