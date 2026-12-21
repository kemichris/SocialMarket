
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
