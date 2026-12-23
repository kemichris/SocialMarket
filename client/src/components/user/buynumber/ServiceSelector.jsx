
import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";

import { getApiErrorMessage } from "../../../utils/apiError";
import { getCountryServices } from "../../../services/buyNumber.service";

export function ServiceSelector({
  selectedCountry,
  selectedService,
  onSelect,
}) {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selectedCountry?.id) return;

    let cancelled = false;

    const fetchServices = async () => {
      setLoading(true);

      try {
        const response = await getCountryServices(selectedCountry.id);

        if (!cancelled) {
          setServices(response.data);
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to fetch services:", error);
          getApiErrorMessage(error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchServices();

    return () => {
      cancelled = true;
    };
  }, [selectedCountry?.id]);

  const filteredServices = useMemo(() => {
    return services.filter((service) =>
      service.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [services, search]);

  return (
    <section className="rounded-xl border border-border-dark bg-card-dark p-4">
      <h2 className="mb-4 text-xl font-semibold text-secondary">
        2. Select Service
      </h2>

      <div className="relative mb-4">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-light" />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search services..."
          disabled={!selectedCountry}
          className="w-full rounded-lg border border-border-dark bg-bg-dark py-2 pl-9 pr-3 text-sm text-secondary outline-none placeholder:text-muted-light focus:border-green disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      {!selectedCountry ? (
        <p className="py-6 text-center text-sm text-muted-light">
          Select a country to view available services.
        </p>
      ) : loading ? (
        <div className="flex items-center justify-center py-8">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-border-dark border-t-green" />
        </div>
      ) : filteredServices.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted-light">
          No services available.
        </p>
      ) : (
        <div className="max-h-120 space-y-1 overflow-y-auto">
          {filteredServices.map((service) => {
            const isSelected = selectedService?.id === service.id;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelect(service)}
                className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-3 text-left transition ${
                  isSelected
                    ? "border-green bg-hover-2"
                    : "border-transparent hover:bg-hover-2"
                }`}
              >
                <span
                  className={`text-sm font-medium ${
                    isSelected ? "text-hover-text" : "text-white"
                  }`}
                >
                  {service.name}
                </span>

                <span className="shrink-0 text-sm font-semibold text-green-light">
                  {service.price}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
