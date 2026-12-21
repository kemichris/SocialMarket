import express from 'express';

import * as walletControllers from '../controllers/wallet.controller.js';

import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', protect, walletControllers.getWallet);

router.get(
    '/transactions',
    protect,
    walletControllers.getWalletTransactions
);

export default router;
