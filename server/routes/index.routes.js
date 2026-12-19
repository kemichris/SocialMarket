import express from 'express';
import authRoutes from './auth.routes.js'
import serviceRoutes from './service.routes.js'

const router = express.Router();


router.use('/auth', authRoutes)
router.use('/services', serviceRoutes)

export default router;