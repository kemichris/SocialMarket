
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FiCheckCircle,
  FiClock,
  FiXCircle,
  FiRefreshCw,
} from 'react-icons/fi';

import { initializeCsrfToken } from '../../utils/axios';
import { verifyDeposit } from '../../services/deposit.service';
import { formatMoney } from '../../utils/formatMoney';

export function DepositVerify() {
  const [searchParams] = useSearchParams();

  const paymentReference = searchParams.get('paymentReference');

  const [status, setStatus] = useState('VERIFYING');
  const [message, setMessage] = useState(
    'Please wait while we confirm your payment.',
  );
  const [amount, setAmount] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);

  // Prevent duplicate automatic verification requests.
  const verificationStarted = useRef(false);

  // Verify the existing payment using its reference.
  const verifyPayment = useCallback(async () => {
    if (!paymentReference || verificationStarted.current && isVerifying) {
      return;
    }

    try {
      setIsVerifying(true);
      setStatus('VERIFYING');
      setMessage('Checking your payment. Please wait...');

      // Restore CSRF token before making the verification request.
      await initializeCsrfToken();

      const result = await verifyDeposit(paymentReference);

      // Normalize payment status.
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
      console.error('Payment verification failed:', error);

      setStatus('PENDING');
      setMessage(
        'We could not confirm your payment yet. Please check your connection and try again.',
      );
    } finally {
      setIsVerifying(false);
    }
  }, [paymentReference, isVerifying]);

  // Automatically verify payment when returning from Monnify.
  useEffect(() => {
    if (!paymentReference || verificationStarted.current) return;

    verificationStarted.current = true;

    const timer = setTimeout(() => {
      verifyPayment();
    }, 0);

    return () => clearTimeout(timer);
  }, [paymentReference, verifyPayment]);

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

          {/* Payment status icon */}
          <div className="mb-5 flex justify-center">
            {isSuccessful ? (
              <FiCheckCircle className="h-16 w-16 text-green-light" />
            ) : isPending ? (
              <FiClock className="h-16 w-16 text-orange" />
            ) : (
              <FiXCircle className="h-16 w-16 text-orange" />
            )}
          </div>

          {/* Payment status heading */}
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

          {/* Deposit amount */}
          {amount !== null && (
            <div className="mt-5 rounded-lg border border-border-dark bg-bg-dark p-4">
              <p className="text-xs text-muted-light">Deposit Amount</p>

              <p className="mt-1 text-2xl font-bold text-green-light">
                {formatMoney(amount)}
              </p>
            </div>
          )}

          <div className="mt-6 space-y-3">

            {/* Retry verification */}
            {!isSuccessful && paymentReference && (
              <button
                type="button"
                onClick={verifyPayment}
                disabled={isVerifying}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green px-4 py-3 text-sm font-semibold text-white transition hover:bg-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FiRefreshCw
                  className={isVerifying ? 'animate-spin' : ''}
                />

                {isVerifying ? 'Verifying Payment...' : 'Retry Verification'}
              </button>
            )}

            <Link
              to="/dashboard"
              className="block w-full rounded-lg border border-border-dark px-4 py-3 text-sm font-semibold text-secondary transition hover:bg-hover-2"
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
