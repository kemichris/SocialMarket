import cron from 'node-cron';
import { syncExchangeRate } from '../services/exchangeRate.service.js';

let isRunning = false;

export const startExchangeRateJob = () => {
    cron.schedule(
        '0 9 * * *',
        async () => {
            if (isRunning) {
                console.log('Exchange rate sync skipped: previous sync is still running.');
                return;
            }

            isRunning = true;

            try {
                console.log('Starting daily USD/NGN exchange rate synchronization...');

                const exchangeRate = await syncExchangeRate();

                console.log('USD/NGN exchange rate synchronized:', {
                    rate: exchangeRate.rate,
                    source: exchangeRate.source,
                    rateDate: exchangeRate.rateDate,
                });
            } catch (error) {
                console.error(
                    'Daily exchange rate synchronization failed:',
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

    console.log('Daily exchange rate synchronization scheduled for 9:00 AM WAT.');
};
