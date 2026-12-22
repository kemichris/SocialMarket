
import express from 'express';
import * as supplierControllers from '../controllers/supplier.controller.js'
import { validate } from '../middlewares/validate.middleware.js';
import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';
import * as supplierValidators from '../validators/supplier.validator.js';

const router = express.Router();

// Create supplier.
router.post(
    '/',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(supplierValidators.createSupplierSchema),
    supplierControllers.createSupplier
);

// Synchronize supplier balance.
router.post(
    '/:id/balance/sync',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    supplierControllers.syncSupplierBalance
);


// Get all suppliers.
router.get(
    '/',
    protect,
    authorize('admin'),
    supplierControllers.getSuppliers
);

// Get supplier by ID.
router.get(
    '/:id',
    protect,
    authorize('admin'),
    supplierControllers.getSupplierById
);

// Update supplier.
router.patch(
    '/:id',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(supplierValidators.updateSupplierSchema),
    supplierControllers.updateSupplier
);

// Update supplier credentials.
router.patch(
    '/:id/credentials',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(supplierValidators.updateSupplierCredentialsSchema),
    supplierControllers.updateSupplierCredentials
);

// delete supplier by ID
router.delete(
    '/:id',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    supplierControllers.deleteSupplier
);

export default router;


