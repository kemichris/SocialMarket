import { z } from 'zod';

// Create Service
export const createServiceSchema = z.object({
    name: z.string().trim().min(2, 'Service name must be at least 2 characters'),
    slug: z.string()
        .trim()
        .min(2, 'Slug must be at least 2 characters')
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format'),

    type: z.enum(['VIRTUAL_NUMBER', 'TEMP_EMAIL']),

    description: z.string().trim().optional(),
    icon: z.string().trim().optional(),
});

// Update Service
export const updateServiceSchema = createServiceSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        { message: 'At least one field is required for an update' }
    );



// Get Services with Pagination
export const getServicesSchema = z.object({
    page: z.coerce.number()
        .int()
        .min(1, 'Page must be at least 1')
        .default(1),

    limit: z.coerce.number()
        .int()
        .min(1, 'Limit must be at least 1')
        .max(100, 'Limit cannot exceed 100')
        .default(10),
});
