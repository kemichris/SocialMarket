import { useState } from "react";

import { initializeDeposit } from "../../../services/deposit.service";
import { getApiErrorMessage } from "../../../utils/apiError";

const quickAmounts = [1000, 2500, 5000, 10000, 25000, 50000];

const MIN_AMOUNT = 500;
const MAX_AMOUNT = 10000000;

export function DepositForm() {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const numericAmount = Number(amount);

  const isValidAmount =
    amount !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount >= MIN_AMOUNT &&
    numericAmount <= MAX_AMOUNT;

  const handleDeposit = async () => {
    if (!isValidAmount || loading) return;

    try {
      setLoading(true);

      const response = await initializeDeposit({
        amount: numericAmount,
      });

      const checkoutUrl = response.data?.checkoutUrl;

      if (!checkoutUrl) {
        throw new Error("Monnify checkout URL was not returned.");
      }

      window.location.href = checkoutUrl;
    } catch (error) {
      getApiErrorMessage(error);
      setLoading(false);
    }
  };

  return (
    <section className="rounded-xl border border-border-dark bg-card-dark p-5">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-secondary">Deposit Funds</h2>

        <p className="mt-1 text-sm text-muted-light">
          Add funds to your Numly wallet securely.
        </p>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-medium text-white">
          Amount
        </label>

        <div className="flex items-center rounded-lg border border-border-dark bg-bg-dark px-3 focus-within:border-green">
          <span className="text-lg font-semibold text-muted-light">₦</span>

          <input
            type="number"
            min={MIN_AMOUNT}
            max={MAX_AMOUNT}
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            disabled={loading}
            className="w-full bg-transparent px-3 py-3 text-white outline-none placeholder:text-muted-light"
          />
        </div>

        <p className="mt-2 text-xs text-muted-light">
          Between ₦500 and ₦10,000,000. Funds settle automatically once the
          gateway confirms.
        </p>
      </div>

      <div className="mb-5">
        <p className="mb-3 text-sm font-medium text-white">Quick picks</p>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {quickAmounts.map((value) => (
            <button
              key={value}
              type="button"
              disabled={loading}
              onClick={() => setAmount(String(value))}
              className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                numericAmount === value
                  ? "border-green bg-hover-2 text-hover-text"
                  : "border-border-dark text-white hover:border-green hover:text-green-light"
              }`}
            >
              ₦{value.toLocaleString("en-NG")}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={handleDeposit}
        disabled={!isValidAmount || loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-green px-4 py-3 text-sm font-semibold text-white transition hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Initializing payment...
          </>
        ) : (
          "Continue to payment"
        )}
      </button>

      <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted-light">
        <span>🔒</span>
        Secure payment via Monnify (card / bank transfer). Balance updates
        automatically.
      </div>
    </section>
  );
}
