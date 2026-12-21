import express from 'express';
import authRoutes from './auth.routes.js'
import serviceRoutes from './service.routes.js'
import supplyRoutes from './supplier.routes.js'
import countryRoutes from './country.routes.js'

const router = express.Router();


router.use('/auth', authRoutes)
router.use('/services', serviceRoutes)
router.use('/suppliers', supplyRoutes)
router.use('/countries', countryRoutes)


export default router;