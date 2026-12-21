import { z } from 'zod';

export const getSupplierServicesSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    supplierId: z.string().optional(),
    serviceId: z.string().optional(),
    countryId: z.string().optional(),
    isAvailable: z.enum(['true', 'false']).optional(),
}).strict();

export const updateSupplierServiceSchema = z.object({
    isAvailable: z.boolean().optional(),
    priority: z.number().int().min(1, 'Priority must be at least 1').optional(),
}).strict().refine(
    (data) => Object.keys(data).length > 0,
    { message: 'At least one field is required for an update' }
);