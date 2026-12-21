import { z } from 'zod';

// Create Service
export const createServiceSchema = z.object({
    name: z.string()
        .trim()
        .min(2, 'Service name must be at least 2 characters'),

    slug: z.string()
        .trim()
        .min(2, 'Slug must be at least 2 characters')
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug format'),

    type: z.enum(['VIRTUAL_NUMBER', 'TEMP_EMAIL']),

    description: z.string().trim().optional(),
    icon: z.string().trim().optional(),
}).strict();

// Update Service
export const updateServiceSchema = createServiceSchema
    .partial()
    .strict()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: 'At least one field is required for an update',
        }
    );

// Get Services with Pagination and Filters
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

    search: z.string().trim().optional(),

    type: z.enum(['VIRTUAL_NUMBER', 'TEMP_EMAIL']).optional(),

    isActive: z.enum(['true', 'false']).optional(),
}).strict();


export const updateServiceCountryStatusSchema = z.object({
    isActive: z.boolean(),
}).strict();