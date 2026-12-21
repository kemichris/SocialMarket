import express from 'express';

import * as supplierServiceControllers from '../controllers/supplierService.controller.js';
import * as supplierServiceValidators from '../validators/supplierService.validator.js';

import { validate } from '../middlewares/validate.middleware.js';
import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get(
    '/',
    protect,
    authorize('admin'),
    validate(supplierServiceValidators.getSupplierServicesSchema, 'query'),
    supplierServiceControllers.getSupplierServices
);

router.get(
    '/:id',
    protect,
    authorize('admin'),
    supplierServiceControllers.getSupplierServiceById
);

router.patch(
    '/:id',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(supplierServiceValidators.updateSupplierServiceSchema),
    supplierServiceControllers.updateSupplierService
);

export default router;