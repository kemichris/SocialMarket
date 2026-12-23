
import { FaWallet } from 'react-icons/fa';

export function OrderSummary({
    selectedCountry,
    selectedService,
    walletBalance = 0,
}) {
    const canPurchase = Boolean(selectedCountry && selectedService);

    const handlePurchase = () => {
        if (!canPurchase) return;

        // We'll connect the purchase API here.
    };

    return (
        <section className='rounded-xl border border-border-dark bg-card-dark p-4'>
            <h2 className='mb-4 text-xl font-semibold text-secondary'>
                3. Order Summary
            </h2>

            <div className='space-y-5'>
                <div className='space-y-4'>
                    <div className='flex justify-between gap-3 text-sm'>
                        <span className='text-muted-light'>Country</span>
                        <span className='font-medium text-secondary'>
                            {selectedCountry?.name ?? 'Not selected'}
                        </span>
                    </div>

                    <div className='flex justify-between gap-3 text-sm'>
                        <span className='text-muted-light'>Service</span>
                        <span className='font-medium text-secondary'>
                            {selectedService?.name ?? 'Not selected'}
                        </span>
                    </div>

                    <div className='flex justify-between gap-3 text-sm'>
                        <span className='text-muted-light'>Price</span>
                        <span className='font-semibold text-green-light'>
                            {selectedService?.price ?? '—'}
                        </span>
                    </div>
                </div>

                <div className='rounded-lg border border-border-dark bg-bg-dark p-3'>
                    <div className='mb-2 flex items-center gap-2 text-sm text-muted-light'>
                        <FaWallet className='text-green-light' />
                        Wallet Balance
                    </div>

                    <p className='text-lg font-bold text-secondary'>
                        ₦{Number(walletBalance).toLocaleString('en-NG')}
                    </p>
                </div>

                <button
                    type='button'
                    disabled={!canPurchase}
                    onClick={handlePurchase}
                    className='w-full rounded-lg bg-green px-4 py-3 text-sm font-semibold text-white transition hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40'
                >
                    Buy Number
                </button>
            </div>
        </section>
    );
}
