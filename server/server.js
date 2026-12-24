import 'dotenv/config';
import app from './app.js';
import { db } from './prisma/db.js';
import { seedRoles } from './seeders/seedRoles.js';
import startTokenCleanupJob from './jobs/tokenCleanup.job.js';
import { startSupplierBalanceJob } from './jobs/supplierBalance.job.js';
import { startExchangeRateJob } from './jobs/exchangeRate.job.js';
import { startPaymentReconciliationJob } from './jobs/paymentReconciliation.job.js';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await db.connect();

        await seedRoles();

        console.log('PostgreSQL connected successfully');
        
        startPaymentReconciliationJob()
        startTokenCleanupJob();
        startSupplierBalanceJob();
        startExchangeRateJob();


        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();