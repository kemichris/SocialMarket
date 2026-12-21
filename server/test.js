import { syncExchangeRate, getLatestExchangeRate } from "./services/exchangeRate.service.js";

try {
    const syncedRate = await syncExchangeRate();

    console.log('Exchange rate synchronized successfully:');
    console.log(syncedRate);

    const latestRate = await getLatestExchangeRate();

    console.log('Latest stored exchange rate:');
    console.log(latestRate);
} catch (error) {
    console.error('Exchange rate synchronization failed:', error.message);
}