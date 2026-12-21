import express from 'express';

import * as exchangeRateControllers from '../controllers/exchangeRate.controller.js';

import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get(
    '/latest',
    protect,
    authorize('admin'),
    exchangeRateControllers.getLatestExchangeRate
);

router.get(
    '/history',
    protect,
    authorize('admin'),
    exchangeRateControllers.getExchangeRateHistory
);

router.post(
    '/sync',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('admin'),
    exchangeRateControllers.syncExchangeRate
);

export default router;
