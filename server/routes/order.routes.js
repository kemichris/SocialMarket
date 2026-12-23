import express from 'express';

import * as orderControllers from '../controllers/order.controller.js';

import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/numbers',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('user', 'admin'),
    orderControllers.getNumberOrders
);



export default router;
