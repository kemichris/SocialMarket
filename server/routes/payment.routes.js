import express from 'express';

import * as paymentControllers from '../controllers/payment.controller.js';

import { handleMonnifyWebhook } from '../controllers/monnify.webhook.controller.js';

import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/deposit',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('user',),
    paymentControllers.initializeDeposit
);

router.post('/verify',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('user',),
    paymentControllers.verifyDeposit
);

// Monnify webhook — no customer authentication or CSRF middleware.
router.post('/monnify/webhook', handleMonnifyWebhook);


router.get(
    '/history',
    protect,
    authorize('user'),
    paymentControllers.getPaymentHistoryController
);

export default router;
