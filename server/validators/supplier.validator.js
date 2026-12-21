import { z } from 'zod';

// Validate supplier creation.
export const createSupplierSchema = z.object({
    name: z.string()
        .trim()
        .min(2, 'Supplier name must be at least 2 characters.')
        .max(100, 'Supplier name cannot exceed 100 characters.'),

    slug: z.string()
        .trim()
        .min(2, 'Supplier slug must be at least 2 characters.')
        .max(100, 'Supplier slug cannot exceed 100 characters.')
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            'Supplier slug must contain lowercase letters, numbers and hyphens only.'
        ),

    apiBaseUrl: z.string()
        .trim()
        .url('Enter a valid API base URL.')
        .refine(
            (value) => {
                try {
                    return new URL(value).protocol === 'https:';
                } catch {
                    return false;
                }
            },
            'Supplier API URL must use HTTPS.'
        ),

    currency: z.string()
        .trim()
        .length(3, 'Currency must be a three-letter currency code.')
        .transform((value) => value.toUpperCase())
        .default('USD'),
});

// Validate supplier updates.
export const updateSupplierSchema = z.object({
    name: z.string()
        .trim()
        .min(2, 'Supplier name must be at least 2 characters.')
        .max(100, 'Supplier name cannot exceed 100 characters.')
        .optional(),

    slug: z.string()
        .trim()
        .min(2, 'Supplier slug must be at least 2 characters.')
        .max(100, 'Supplier slug cannot exceed 100 characters.')
        .regex(
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
            'Supplier slug must contain lowercase letters, numbers and hyphens only.'
        )
        .optional(),

    apiBaseUrl: z.string()
        .trim()
        .url('Enter a valid API base URL.')
        .refine(
            (value) => {
                try {
                    return new URL(value).protocol === 'https:';
                } catch {
                    return false;
                }
            },
            'Supplier API URL must use HTTPS.'
        )
        .optional(),

    currency: z.string()
        .trim()
        .length(3, 'Currency must be a three-letter currency code.')
        .transform((value) => value.toUpperCase())
        .optional(),
})
    .strict()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: 'Provide at least one field to update.',
        }
    );


// Validate supplier credential updates.
export const updateSupplierCredentialsSchema = z.object({
    apiKey: z.string()
        .min(1, 'API key cannot be empty.')
        .optional(),

    apiSecret: z.string()
        .min(1, 'API secret cannot be empty.')
        .optional(),
})
.strict()
.refine(
    (data) => data.apiKey !== undefined || data.apiSecret !== undefined,
    {
        message: 'Provide an API key or API secret.',
    }
);