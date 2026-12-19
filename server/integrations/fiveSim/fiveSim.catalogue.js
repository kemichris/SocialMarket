
import fiveSimClient from './fiveSim.client.js';

// Fetch the authenticated 5SIM account profile.
export const getFiveSimProfile = async () => {
    const response = await fiveSimClient.get('/user/profile');
    return response.data;
};

// Fetch all countries supported by 5SIM.
export const getFiveSimCountries = async () => {
    const response = await fiveSimClient.get('/guest/countries');
    return response.data;
};

// Fetch products available for a specific country.
export const getFiveSimProducts = async (country, operator = 'any') => {
    const response = await fiveSimClient.get(
        `/guest/products/${country}/${operator}`
    );

    return response.data;
};

// Retrieve the complete catalogue in batches.
export const getFiveSimCatalogue = async () => {
    const countries = await getFiveSimCountries();

    if (!countries || typeof countries !== 'object' || Array.isArray(countries)) {
        throw new Error('5SIM returned an invalid country catalogue.');
    }

    const catalogue = [];
    const successfulCountries = [];
    const skippedCountries = [];

    const countryEntries = Object.entries(countries);

    // Process five countries concurrently to avoid excessive API requests.
    for (let i = 0; i < countryEntries.length; i += 5) {
        const batch = countryEntries.slice(i, i + 5);

        const results = await Promise.all(
            batch.map(async ([countrySlug, countryData]) => {
                try {
                    const products = await getFiveSimProducts(countrySlug);

                    if (
                        !products ||
                        typeof products !== 'object' ||
                        Array.isArray(products)
                    ) {
                        throw new Error('Invalid products response.');
                    }

                    const countryCode = Object.keys(countryData.iso || {})[0];
                    const dialCode = Object.keys(countryData.prefix || {})[0];

                    // Track successful requests independently of product count.
                    successfulCountries.push({
                        country: countrySlug,
                        countryName: countryData.text_en,
                        countryCode,
                        dialCode,
                    });

                    return Object.entries(products).map(
                        ([serviceSlug, productData]) => ({
                            country: countrySlug,
                            countryName: countryData.text_en,
                            countryCode,
                            dialCode,
                            service: serviceSlug,
                            category: productData.Category,
                            quantity: productData.Qty,
                            price: productData.Price,
                        })
                    );
                } catch (error) {
                    skippedCountries.push({
                        country: countrySlug,
                        reason: error.response?.data || error.message,
                    });

                    return [];
                }
            })
        );

        catalogue.push(...results.flat());
    }

    return {
        catalogue,
        successfulCountries,
        skippedCountries,
    };
};
