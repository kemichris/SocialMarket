import cron from 'node-cron';
import { reconcilePendingWalletDeposits } from '../services/payment.service.js';

let isRunning = false;

export const startPaymentReconciliationJob = () => {
    cron.schedule(
        '*/5 * * * *',
        async () => {
            if (isRunning) {
                console.log(
                    'Payment reconciliation skipped: previous run is still running.'
                );
                return;
            }

            isRunning = true;

            try {
                console.log('Starting pending payment reconciliation...');

                const summary = await reconcilePendingWalletDeposits();

                console.log('Payment reconciliation completed:', summary);
            } catch (error) {
                console.error(
                    'Payment reconciliation failed:',
                    error.message
                );
            } finally {
                isRunning = false;
            }
        },
        {
            timezone: 'Africa/Lagos',
        }
    );

    console.log('Payment reconciliation scheduled every 5 minutes.');
};
