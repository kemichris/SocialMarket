import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";

import { getApiErrorMessage } from "../../../utils/apiError";
import { getAllActiveCountries } from "../../../services/buyNumber.service";

export function CountrySelector({ selectedCountry, onSelect }) {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await getAllActiveCountries();
        setCountries(response.data);
      } catch (error) {
        console.error("Failed to fetch countries:", error);
        getApiErrorMessage(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const filteredCountries = useMemo(() => {
    const getPriority = (country) => {
      const name = country.name?.trim().toLowerCase();
      const isoCode = country.isoCode?.trim().toUpperCase();
      const code = country.code?.trim().toUpperCase();

      // United States
      if (
        name === "united states" ||
        ["US", "USA"].includes(isoCode) ||
        ["US", "USA"].includes(code)
      ) {
        return 0;
      }

      // United Kingdom
      if (
        name === "united kingdom" ||
        ["GB", "GBR", "UK"].includes(isoCode) ||
        ["GB", "GBR", "UK"].includes(code)
      ) {
        return 1;
      }

      return 2;
    };

    return countries
      .filter((country) =>
        country.name.toLowerCase().includes(search.toLowerCase()),
      )
      .sort((a, b) => {
        const priorityDifference = getPriority(a) - getPriority(b);

        if (priorityDifference !== 0) {
          return priorityDifference;
        }

        return a.name.localeCompare(b.name);
      });
  }, [countries, search]);

  return (
    <section className="rounded-xl border border-border-dark bg-card-dark p-4">
      <h2 className="mb-4 text-xl font-semibold text-secondary">
        1. Select Country
      </h2>

      <div className="relative mb-4">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-light" />

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search countries..."
          className="w-full rounded-lg border border-border-dark bg-bg-dark py-2 pl-9 pr-3 text-sm text-secondary outline-none placeholder:text-muted-light focus:border-green"
        />
      </div>

      <div className="max-h-120 space-y-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-border-dark border-t-green" />
          </div>
        ) : filteredCountries.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-light">
            No countries found.
          </p>
        ) : (
          filteredCountries.map((country) => {
            const isSelected = selectedCountry?.id === country.id;

            return (
              <button
                key={country.id}
                type="button"
                onClick={() => onSelect(country)}
                className={`flex w-full items-center justify-between rounded-lg border px-3 py-3 text-left transition ${
                  isSelected
                    ? "border-green bg-hover-2"
                    : "border-transparent hover:bg-hover-2"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl">{country.flag}</span>

                  <span
                    className={`text-sm font-medium ${
                      isSelected ? "text-hover-text" : "text-white"
                    }`}
                  >
                    {country.name}
                  </span>
                </span>

                <span className="text-xs text-muted-light">
                  {country.prefix}
                </span>
              </button>
            );
          })
        )}
      </div>
    </section>
  );
}
