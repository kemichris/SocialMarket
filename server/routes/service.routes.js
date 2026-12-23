import express from "express";
import * as serviceControllers from "../controllers/service.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { protectCsrf, verifyOrigin } from "../middlewares/csrf.middleware.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";
import * as serviceValidator from "../validators/service.validator.js";

const router = express.Router();

// Create Service
router.post(
    "/",
    verifyOrigin,
    protectCsrf,
    protect,
    authorize("admin"),
    validate(serviceValidator.createServiceSchema),
    serviceControllers.createService,
);

// Get All Services
router.get(
    "/",
    protect,
    authorize("admin"),
    validate(serviceValidator.getServicesSchema, "query"),
    serviceControllers.getServices,
);

// Get Service By ID
router.get(
    "/:id",
    protect,
    authorize("admin"),
    serviceControllers.getServiceById,
);

// Get countries associated with a service.
router.get(
    "/:id/countries",
    protect,
    authorize("admin"),
    serviceControllers.getServiceCountries,
);
router.get(
    "/country/:countryId",
    protect,
    authorize("user"),
    serviceControllers.getCountryServices,
);

// Update Service
router.patch(
    "/:id",
    verifyOrigin,
    protectCsrf,
    protect,
    authorize("admin"),
    validate(serviceValidator.updateServiceSchema),
    serviceControllers.updateService,
);

router.patch(
    "/:id/countries/:countryId/status",
    verifyOrigin,
    protectCsrf,
    protect,
    authorize("admin"),
    validate(serviceValidator.updateServiceCountryStatusSchema),
    serviceControllers.updateServiceCountryStatus,
);

// Delete Service (Soft Delete)
router.delete(
    "/:id",
    verifyOrigin,
    protectCsrf,
    protect,
    authorize("admin"),
    serviceControllers.deleteService,
);

export default router;
