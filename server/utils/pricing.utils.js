
const RATE_PRECISION = 1_000_000n;

// Calculate supplier cost in kobo from USD cents and USD/NGN rate.
export const calculateSupplierCostKobo = (supplierPrice, exchangeRate) => {
    if (!Number.isSafeInteger(supplierPrice) || supplierPrice < 0) {
        throw new Error('Supplier price must be a non-negative integer in cents.');
    }

    const rateString = String(exchangeRate);

    if (!/^\d+(\.\d{1,6})?$/.test(rateString)) {
        throw new Error('Exchange rate must be a valid positive decimal with up to 6 decimal places.');
    }

    const [whole, fraction = ''] = rateString.split('.');
    const scaledRate =
        BigInt(whole) * RATE_PRECISION +
        BigInt(fraction.padEnd(6, '0'));

    if (scaledRate <= 0n) {
        throw new Error('Exchange rate must be greater than zero.');
    }

    const rawCost = BigInt(supplierPrice) * scaledRate;

    // Round to the nearest kobo.
    const roundedCost = (rawCost + RATE_PRECISION / 2n) / RATE_PRECISION;

    if (roundedCost > BigInt(Number.MAX_SAFE_INTEGER)) {
        throw new Error('Calculated supplier cost exceeds the safe limit.');
    }

    return Number(roundedCost);
};

// Calculate final customer selling price in kobo.
export const calculateSellingPrice = (
    supplierPrice,
    exchangeRate,
    markupValue
) => {
    if (!Number.isSafeInteger(markupValue) || markupValue < 0) {
        throw new Error('Markup must be a non-negative integer in kobo.');
    }

    const supplierCostKobo = calculateSupplierCostKobo(
        supplierPrice,
        exchangeRate
    );

    const sellingPrice = supplierCostKobo + markupValue;

    if (!Number.isSafeInteger(sellingPrice)) {
        throw new Error('Selling price exceeds the safe limit.');
    }

    return {
        supplierCostKobo,
        markupValue,
        sellingPrice,
    };
};
