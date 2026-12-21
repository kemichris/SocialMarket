import cron from 'node-cron';

import { syncFiveSimBalance } from '../integrations/fiveSim/fivesim.balance.js';

let isRunning = false;

// Synchronize supplier balance every 30 minutes.
export const startSupplierBalanceJob = () => {
    cron.schedule('*/30 * * * *', async () => {
        if (isRunning) {
            console.log('Supplier balance sync skipped: previous sync is still running.');
            return;
        }

        isRunning = true;

        try {
            console.log('Starting scheduled 5SIM balance synchronization...');

            const supplier = await syncFiveSimBalance();

            console.log('5SIM balance synchronized successfully:', {
                balance: supplier.balance,
                currency: supplier.currency,
                lastBalanceCheck: supplier.lastBalanceCheck,
            });
        } catch (error) {
            console.error(
                'Scheduled 5SIM balance synchronization failed:',
                error.message
            );
        } finally {
            isRunning = false;
        }
    });

    console.log('Supplier balance synchronization job scheduled.');
};
