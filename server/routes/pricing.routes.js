
import express from 'express';

import * as pricingControllers from '../controllers/pricing.controller.js';
import * as pricingValidators from '../validators/pricing.validators.js';

import { validate } from '../middlewares/validate.middleware.js';
import {
    protectCsrf,
    verifyOrigin,
} from '../middlewares/csrf.middleware.js';

import {
    protect,
    authorize,
} from '../middlewares/auth.middleware.js';

const router = express.Router();

// Calculate price for a service in a country.
router.get(
    '/calculate/:serviceId/:countryId',
    protect,
    authorize('admin'),
    pricingControllers.calculateServicePrice
);

// Create global pricing rule.
router.post(
    '/',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(pricingValidators.createPricingRuleSchema),
    pricingControllers.createPricingRule
);

// Get global pricing rule.
router.get(
    '/',
    protect,
    authorize('admin'),
    pricingControllers.getPricingRule
);

// Update global pricing rule.
router.patch(
    '/',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(pricingValidators.updatePricingRuleSchema),
    pricingControllers.updatePricingRule
);

router.get(
    '/history',
    protect,
    authorize('admin'),
    pricingControllers.getPricingHistory
);

// Get Catalogue Management
router.get(
    '/catalogue',
    protect,
    authorize('admin'),
    validate(pricingValidators.getCatalogueManagementSchema, 'query'),
    pricingControllers.getCatalogueManagement
);

router.get(
    '/live/:countryId/:serviceId',
    protect,
    authorize('user'),
    pricingControllers.getLiveServicePrice
);

// Activate or deactivate global pricing rule.
router.patch(
    '/status',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(pricingValidators.updatePricingRuleStatusSchema),
    pricingControllers.updatePricingRuleStatus
);

export default router;
