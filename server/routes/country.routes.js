import express from 'express';

import * as countryControllers from '../controllers/country.controller.js';
import * as countryValidators from '../validators/country.validator.js';

import { validate } from '../middlewares/validate.middleware.js';
import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post(
    '/',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(countryValidators.createCountrySchema),
    countryControllers.createCountry
);

router.get(
    '/',
    protect,
    authorize('admin'),
    validate(countryValidators.getCountriesSchema, 'query'),
    countryControllers.getCountries
);

router.get(
    '/active',
    protect,
    authorize('user'),
    countryControllers.getAllActiveCountries
);



router.get(
    '/:id',
    protect,
    authorize('admin'),
    countryControllers.getCountryById
);

router.patch(
    '/:id',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(countryValidators.updateCountrySchema),
    countryControllers.updateCountry
);

router.patch(
    '/:id/status',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    validate(countryValidators.updateCountryStatusSchema),
    countryControllers.updateCountryStatus
);

export default router;
