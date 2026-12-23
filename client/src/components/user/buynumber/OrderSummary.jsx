import { useEffect, useState } from "react";
import { FaWallet } from "react-icons/fa";

import { getLiveServicePrice } from "../../../services/buyNumber.service";
import { getApiErrorMessage } from "../../../utils/apiError";

export function OrderSummary({
  selectedCountry,
  selectedService,
  walletBalance = 0,
}) {
  const [price, setPrice] = useState(null);
  const [availableQuantity, setAvailableQuantity] = useState(0);
  const [loadingPrice, setLoadingPrice] = useState(false);

  const canPurchase = Boolean(
    selectedCountry &&
    selectedService &&
    price !== null &&
    availableQuantity > 0,
  );

  // Fetch the latest supplier price whenever the selection changes.
  useEffect(() => {
    if (!selectedCountry?.id || !selectedService?.id) return;

    let cancelled = false;

    const fetchPrice = async () => {
      setLoadingPrice(true);
      setPrice(null);
      setAvailableQuantity(0);

      try {
        const response = await getLiveServicePrice(
          selectedCountry.id,
          selectedService.id,
        );

        if (cancelled) return;

        setPrice(Number(response.data.sellingPrice));
        setAvailableQuantity(Number(response.data.availableQuantity));
      } catch (error) {
        if (!cancelled) {
          getApiErrorMessage(error);
        }
      } finally {
        if (!cancelled) {
          setLoadingPrice(false);
        }
      }
    };

    fetchPrice();

    return () => {
      cancelled = true;
    };
  }, [selectedCountry?.id, selectedService?.id]);

  const hasEnoughBalance = price !== null && Number(walletBalance) >= price;

  const handlePurchase = () => {
    if (!canPurchase || !hasEnoughBalance) return;

    // We'll connect the purchase API here.
  };

  return (
    <section className="rounded-xl border border-border-dark bg-card-dark p-4">
      <h2 className="mb-4 text-xl font-semibold text-secondary">
        3. Order Summary
      </h2>

      <div className="space-y-5">
        <div className="space-y-4">
          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white">Country</span>
            <span className="font-medium text-white">
              {selectedCountry?.name ?? "Not selected"}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white">Service</span>
            <span className="font-medium text-white">
              {selectedService?.name ?? "Not selected"}
            </span>
          </div>

          <div className="flex justify-between gap-3 text-sm">
            <span className="text-white">Price</span>

            <span className="font-semibold text-green-light">
              {loadingPrice ? (
                <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-border-dark border-t-green" />
              ) : price !== null ? (
                `₦${price.toLocaleString("en-NG", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}`
              ) : (
                "—"
              )}
            </span>
          </div>

          {price !== null && (
            <div className="flex justify-between gap-3 text-sm">
              <span className="text-white">Availability</span>
              <span className="font-medium text-white">
                {availableQuantity > 0
                  ? `${availableQuantity} available`
                  : "Out of stock"}
              </span>
            </div>
          )}
        </div>

        <div className="rounded-lg border border-border-dark bg-bg-dark p-3">
          <div className="mb-2 flex items-center gap-2 text-sm text-white">
            <FaWallet className="text-green-light" />
            Wallet Balance
          </div>

          <p className="text-lg font-bold text-white">
            ₦
            {Number(walletBalance).toLocaleString("en-NG", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>

          {price !== null && !hasEnoughBalance && (
            <p className="mt-2 text-xs text-orange">
              Insufficient wallet balance.
            </p>
          )}
        </div>

        <button
          type="button"
          disabled={!canPurchase || !hasEnoughBalance || loadingPrice}
          onClick={handlePurchase}
          className="w-full rounded-lg bg-green px-4 py-3 text-sm font-semibold text-white transition hover:bg-hover disabled:cursor-not-allowed disabled:opacity-40"
        >
          Buy Number
        </button>
      </div>
    </section>
  );
}
