import cron from 'node-cron';
import { cleanupExpiredRefreshTokens } from '../services/tokenCleanup.service.js';

const startTokenCleanupJob = () => {
    cron.schedule('0 2 * * *', async () => {
        try {
            const deleted = await cleanupExpiredRefreshTokens();

            console.log(`Deleted ${deleted} expired refresh tokens.`);
        } catch (error) {
            console.error('Token cleanup failed:', error);
        }
    }, {
        timezone: 'Africa/Lagos',
        noOverlap: true,
    });

}
export default startTokenCleanupJob;