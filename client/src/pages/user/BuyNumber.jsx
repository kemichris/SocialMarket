import { useState, useEffect } from "react";
import { FiArrowLeft } from "react-icons/fi";

import { CountrySelector } from "../../components/user/buynumber/CountrySelector";
import { ServiceSelector } from "../../components/user/buynumber/ServiceSelector";
import { OrderSummary } from "../../components/user/buynumber/OrderSummary";

import { getUserDashboard } from "../../services/user.service";

export function BuyNumber() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [step, setStep] = useState(1);
  const [walletBalance, setWalletBalance] = useState(0);

  useEffect(() => {
    const fetchWalletBalance = async () => {
      try {
        const response = await getUserDashboard();
        setWalletBalance(Number(response.data.walletBalance));
      } catch (error) {
        console.error("Failed to fetch wallet balance:", error);
      }
    };

    fetchWalletBalance();
  }, []);

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setSelectedService(null);
    setStep(2);
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setStep(3);
  };

  const handleBack = () => {
    if (step === 3) {
      setSelectedService(null);
      setStep(2);
    } else if (step === 2) {
      setSelectedCountry(null);
      setStep(1);
    }
  };

  return (
    <>
      <title>Numly Virtual | Buy Number</title>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-primary">Buy a Number</h1>

          <p className="mt-1 text-sm text-muted">
            Select a country and service to get started.
          </p>
        </div>

        {/* Selection progress */}
        <div className="flex items-center gap-3 text-sm">
          <span
            className={
              step >= 1 ? "font-semibold text-green-light" : "text-muted-light"
            }
          >
            1. Country
          </span>

          <span className="text-muted-light">/</span>

          <span
            className={
              step >= 2 ? "font-semibold text-green-light" : "text-muted-light"
            }
          >
            2. Service
          </span>

          <span className="text-muted-light">/</span>

          <span
            className={
              step >= 3 ? "font-semibold text-green-light" : "text-muted-light"
            }
          >
            3. Summary
          </span>
        </div>

        {/* Active selection step */}
        <div className="max-w-2xl">
          {step > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="mb-4 flex items-center gap-2 text-sm text-muted-light transition hover:text-green-light"
            >
              <FiArrowLeft />
              Back
            </button>
          )}

          {step === 1 && (
            <CountrySelector
              selectedCountry={selectedCountry}
              onSelect={handleCountrySelect}
            />
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-border-dark bg-card-dark px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{selectedCountry.flag}</span>

                  <div>
                    <p className="text-xs text-muted-light">Selected country</p>
                    <p className="text-sm font-semibold text-secondary">
                      {selectedCountry.name}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedCountry(null);
                    setSelectedService(null);
                    setStep(1);
                  }}
                  className="text-sm font-medium text-green-light transition hover:text-green"
                >
                  Change
                </button>
              </div>

              <ServiceSelector
                selectedCountry={selectedCountry}
                selectedService={selectedService}
                onSelect={handleServiceSelect}
              />
            </div>
          )}

          {step === 3 && (
            <OrderSummary
              selectedCountry={selectedCountry}
              selectedService={selectedService}
              walletBalance={walletBalance}
            />
          )}
        </div>
      </div>
    </>
  );
}
