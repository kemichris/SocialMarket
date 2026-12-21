
import { Supplier } from '../../prisma/model.js';
import fiveSimClient from './fiveSim.client.js';
import ApiError from '../../utils/apiError.utils.js';

// Synchronize the 5SIM account balance with Numly's database.
export const syncFiveSimBalance = async () => {
    const supplier = await Supplier
        .where({ slug: 'five-sim' })
        .first();

    if (!supplier) {
        throw new ApiError(404, '5SIM supplier not found.');
    }

    if (supplier.status !== 'ACTIVE') {
        throw new ApiError(503, '5SIM supplier is not active.');
    }

    try {
        // Retrieve the latest 5SIM account profile.
        const response = await fiveSimClient.get('/user/profile');

        const balance = response.data?.balance;

        // Validate the balance returned by 5SIM.
        if (
            typeof balance !== 'number' ||
            !Number.isFinite(balance) ||
            balance < 0
        ) {
            throw new ApiError(
                502,
                '5SIM returned an invalid account balance.'
            );
        }

        // Convert USD to cents before storing in the database.
        const balanceInCents = Math.round(balance * 100);

        const updatedSupplier = await Supplier
            .where({ id: supplier.id })
            .update({
                balance: balanceInCents,
                lastBalanceCheck: new Date(),
            });

        return {
            id: updatedSupplier.id,
            name: updatedSupplier.name,
            slug: updatedSupplier.slug,
            currency: updatedSupplier.currency,
            balance: updatedSupplier.balance,
            lastBalanceCheck: updatedSupplier.lastBalanceCheck,
            status: updatedSupplier.status,
        };
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(
            502,
            'Unable to synchronize 5SIM account balance.'
        );
    }
};
