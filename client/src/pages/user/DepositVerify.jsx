
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';

import { initializeCsrfToken } from '../../utils/axios';
import { verifyDeposit } from '../../services/deposit.service';

export function DepositVerify() {
  const [searchParams] = useSearchParams();

  const paymentReference = searchParams.get('paymentReference');

  const [status, setStatus] = useState('VERIFYING');
  const [message, setMessage] = useState(
    'Please wait while we confirm your payment.',
  );
  const [amount, setAmount] = useState(null);

  useEffect(() => {
    if (!paymentReference) return;

    let cancelled = false;

    const verifyPayment = async () => {
      try {
        // Restore the CSRF token after returning from Monnify.
        await initializeCsrfToken();

        if (cancelled) return;

        // Verify payment after CSRF initialization.
        const result = await verifyDeposit(paymentReference);

        if (cancelled) return;

        // Normalize the status to avoid casing inconsistencies.
        const paymentStatus = result.status?.toUpperCase();

        setStatus(paymentStatus || 'PENDING');

        if (result.amount !== undefined) {
          setAmount(result.amount);
        }

        if (paymentStatus === 'SUCCESSFUL') {
          setMessage('Your wallet has been funded successfully.');
        } else {
          setMessage(
            result.message || 'Your payment is still awaiting confirmation.',
          );
        }
      } catch (error) {
        if (cancelled) return;

        console.error('Payment verification failed:', error);

        setStatus('PENDING');
        setMessage(
          'We could not confirm your payment yet. Please check your wallet or try again shortly.',
        );
      }
    };

    verifyPayment();

    return () => {
      cancelled = true;
    };
  }, [paymentReference]);

  const displayStatus = paymentReference ? status : 'FAILED';

  const displayMessage = paymentReference
    ? message
    : 'Payment reference was not provided.';

  const isSuccessful = displayStatus === 'SUCCESSFUL';
  const isPending =
    displayStatus === 'VERIFYING' || displayStatus === 'PENDING';

  return (
    <>
      <title>Numly Virtual | Payment Verification</title>

      <div className="flex min-h-[60vh] items-center justify-center">
        <section className="w-full max-w-md rounded-xl border border-border-dark bg-card-dark p-6 text-center">
          <div className="mb-5 flex justify-center">
            {isSuccessful ? (
              <FiCheckCircle className="h-16 w-16 text-green-light" />
            ) : isPending ? (
              <FiClock className="h-16 w-16 text-orange" />
            ) : (
              <FiXCircle className="h-16 w-16 text-orange" />
            )}
          </div>

          <h1 className="text-xl font-bold text-secondary">
            {isSuccessful
              ? 'Payment Successful'
              : isPending
                ? 'Payment Processing'
                : 'Payment Verification'}
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted-light">
            {displayMessage}
          </p>

          {amount !== null && (
            <div className="mt-5 rounded-lg border border-border-dark bg-bg-dark p-4">
              <p className="text-xs text-muted-light">Deposit Amount</p>

              <p className="mt-1 text-2xl font-bold text-green-light">
                ₦
                {Number(amount).toLocaleString('en-NG', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </div>
          )}

          <div className="mt-6 space-y-3">
            <Link
              to="/dashboard"
              className="block w-full rounded-lg bg-green px-4 py-3 text-sm font-semibold text-white transition hover:bg-hover"
            >
              Go to Dashboard
            </Link>

            {!isSuccessful && (
              <Link
                to="/wallet/deposit"
                className="block w-full rounded-lg border border-border-dark px-4 py-3 text-sm font-semibold text-secondary transition hover:bg-hover-2"
              >
                Return to Deposit
              </Link>
            )}
          </div>
        </section>
      </div>
    </>
  );
}