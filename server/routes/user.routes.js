import express from 'express';

import * as userControllers from '../controllers/user.controller.js';

// import { validate } from '../middlewares/validate.middleware.js';
import { protectCsrf, verifyOrigin } from '../middlewares/csrf.middleware.js';
import { protect, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/dashboard',
    verifyOrigin,
    protectCsrf,
    protect,
    authorize('user', 'admin'),
    userControllers.getUserDashboard
);



export default router;
