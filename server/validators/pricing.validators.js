
import { z } from 'zod';

// Create Global Pricing Rule
export const createPricingRuleSchema = z.object({
    markupValue: z.number()
        .min(0, 'Markup cannot be negative')
        .refine(
            (value) => /^\d+(\.\d{1,2})?$/.test(String(value)),
            'Markup can have a maximum of 2 decimal places'
        ),
}).strict();

// Update Global Pricing Rule
export const updatePricingRuleSchema = z.object({
    markupValue: z.number()
        .min(0, 'Markup cannot be negative')
        .refine(
            (value) => /^\d+(\.\d{1,2})?$/.test(String(value)),
            'Markup can have a maximum of 2 decimal places'
        ),
}).strict();

// Activate or Deactivate Global Pricing Rule
export const updatePricingRuleStatusSchema = z.object({
    isActive: z.boolean(),
}).strict();

export const getCatalogueManagementSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    search: z.string().trim().optional(),
}).strict();
