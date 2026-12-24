
const steps = [
    'Enter an amount in Naira.',
    'Continue to the gateway and pay using your preferred payment method.',
    'Your balance updates automatically once the payment is confirmed.',
];

export function HowItWorks() {
    return (
        <section className='rounded-xl border border-border-dark bg-card-dark p-5'>
            <h2 className='mb-5 text-lg font-semibold text-secondary'>
                How it works
            </h2>

            <div className='space-y-5'>
                {steps.map((step, index) => (
                    <div key={step} className='flex items-start gap-3'>
                        <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-hover-2 text-xs font-bold text-green-light'>
                            {index + 1}
                        </span>

                        <p className='pt-1 text-sm text-muted-light'>
                            {step}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
