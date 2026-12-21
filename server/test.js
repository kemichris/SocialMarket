import {
    creditWallet,
    debitWallet,
} from './services/walletTransaction.service.js';

const userId = '467e015a-22e2-4daa-b682-249c47b1e38b';

try {
    // Test wallet credit: ₦1,000.
    console.log('\n--- CREDIT TEST ---');

    const credit = await creditWallet({
        userId,
        amount: 1000,
        type: 'ADJUSTMENT',
        description: 'Wallet credit test',
    });

    console.log('Credit result:', credit);

    // Test wallet debit: ₦300.
    console.log('\n--- DEBIT TEST ---');

    const debit = await debitWallet({
        userId,
        amount: 300,
        type: 'ADJUSTMENT',
        description: 'Wallet debit test',
    });

    console.log('Debit result:', debit);

    // Test insufficient balance.
    console.log('\n--- INSUFFICIENT BALANCE TEST ---');

    await debitWallet({
        userId,
        amount: 1000000,
        type: 'PURCHASE',
        description: 'Insufficient balance test',
    });

} catch (error) {
    console.log('Expected test result:', error.message);
}
