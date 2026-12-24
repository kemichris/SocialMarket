import express from 'express';
import authRoutes from './auth.routes.js'
import userRoutes from './user.routes.js'
import serviceRoutes from './service.routes.js'
import supplyRoutes from './supplier.routes.js'
import countryRoutes from './country.routes.js'
import supplierServiceRoutes from './supplierService.routes.js'
import exchangeRateRoutes from './exchangeRate.routes.js'
import pricingRoutes from './pricing.routes.js'
import walletRoutes from './wallet.routes.js'
import paymentRoutes from './payment.routes.js'
import orderRoutes from './order.routes.js'


const router = express.Router();


router.use('/auth', authRoutes)
router.use('/user', userRoutes)
router.use('/services', serviceRoutes)
router.use('/suppliers', supplyRoutes)
router.use('/countries', countryRoutes)
router.use('/supplier-services', supplierServiceRoutes)
router.use('/exchange-rates', exchangeRateRoutes);
router.use('/pricing', pricingRoutes);
router.use('/wallet', walletRoutes);
router.use('/payments', paymentRoutes);
router.use('/orders', orderRoutes);


export default router;