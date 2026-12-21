import { z } from 'zod';

export const createCountrySchema = z.object({
    name: z.string().trim().min(2, 'Country name must be at least 2 characters'),
    code: z.string().trim().length(2, 'Country code must be 2 characters').toUpperCase(),
    isoCode: z.string().trim().length(3, 'ISO code must be 3 characters').toUpperCase(),
    dialCode: z.string().trim().optional(),
    flag: z.string().trim().optional(),
}).strict();

export const updateCountrySchema = createCountrySchema.partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        { message: 'At least one field is required for an update' }
    );

export const getCountriesSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().trim().optional(),
    isActive: z.enum(['true', 'false']).optional(),
}).strict();

export const updateCountryStatusSchema = z.object({
    isActive: z.boolean(),
}).strict();
