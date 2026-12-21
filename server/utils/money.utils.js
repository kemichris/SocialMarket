
const toMinorUnits = (amount, currencyName) => {
    const value = String(amount).trim();

    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
        throw new Error(`Invalid ${currencyName} amount. Maximum 2 decimal places allowed.`);
    }

    const [whole, fraction = ''] = value.split('.');

    const minorUnits = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));

    if (!Number.isSafeInteger(minorUnits)) {
        throw new Error(`${currencyName} amount exceeds the safe limit.`);
    }

    return minorUnits;
};

// Convert Naira to Kobo
export const nairaToKobo = (naira) => {
    return toMinorUnits(naira, 'NGN');
};

// Convert Kobo to Naira
export const koboToNaira = (kobo) => {
    if (!Number.isSafeInteger(kobo) || kobo < 0) {
        throw new Error('Kobo must be a non-negative safe integer.');
    }

    return (kobo / 100).toFixed(2);
};

// Convert USD to cents
export const usdToCents = (usd) => {
    return toMinorUnits(usd, 'USD');
};

// Convert cents to USD
export const centsToUsd = (cents) => {
    if (!Number.isSafeInteger(cents) || cents < 0) {
        throw new Error('Cents must be a non-negative safe integer.');
    }

    return (cents / 100).toFixed(2);
};
