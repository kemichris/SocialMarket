import 'dotenv/config';
import { syncFiveSimCatalogue } from './services/fiveSim.sync.service.js';

try {
    const result = await syncFiveSimCatalogue();

    console.log('5SIM synchronization completed.');
    console.dir(result, { depth: null });
} catch (error) {
    console.error('Synchronization failed:', error.statusCode, error.message);
    console.error(error.errors);
}