import { Country } from '../prisma/model.js';
import ApiError from '../utils/apiError.utils.js';

// Create Country
export const createCountry = async (data) => {
    const existingCountry = await Country
        .where({ code: data.code })
        .first();

    if (existingCountry) {
        throw new ApiError(409, 'A country with this country code already exists');
    }

    const existingIsoCode = await Country
        .where({ isoCode: data.isoCode })
        .first();

    if (existingIsoCode) {
        throw new ApiError(409, 'A country with this ISO code already exists');
    }

    return await Country.create(data);
};

// Get Countries
export const getCountries = async (page = 1, limit = 10, filters = {}) => {
    const { search, isActive } = filters;

    const where = {};

    if (isActive !== undefined) {
        where.isActive = isActive;
    }

    let countries = await Country
        .where(where)
        .orderBy((c) => c.name.asc())
        .all();

    if (search) {
        const searchTerm = search.toLowerCase();

        countries = countries.filter((country) =>
            country.name.toLowerCase().includes(searchTerm) ||
            country.code.toLowerCase().includes(searchTerm) ||
            country.isoCode.toLowerCase().includes(searchTerm)
        );
    }

    const total = countries.length;
    const offset = (page - 1) * limit;
    const paginatedCountries = countries.slice(offset, offset + limit);

    return {
        countries: paginatedCountries,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// Get all active countries for customer selection
export const getAllActiveCountries = async () => {
    return await Country
        .where({ isActive: true })
        .orderBy((c) => c.name.asc())
        .all();
};

// Get Country By ID
export const getCountryById = async (id) => {
    const country = await Country
        .where({ id })
        .first();

    if (!country) {
        throw new ApiError(404, 'Country not found');
    }

    return country;
};

// Update Country
export const updateCountry = async (id, data) => {
    const existingCountry = await Country
        .where({ id })
        .first();

    if (!existingCountry) {
        throw new ApiError(404, 'Country not found');
    }

    if (data.code && data.code !== existingCountry.code) {
        const codeExists = await Country
            .where({ code: data.code })
            .first();

        if (codeExists) {
            throw new ApiError(409, 'A country with this country code already exists');
        }
    }

    if (data.isoCode && data.isoCode !== existingCountry.isoCode) {
        const isoCodeExists = await Country
            .where({ isoCode: data.isoCode })
            .first();

        if (isoCodeExists) {
            throw new ApiError(409, 'A country with this ISO code already exists');
        }
    }

    return await Country
        .where({ id })
        .update(data);
};

// Activate or Deactivate Country
export const updateCountryStatus = async (id, isActive) => {
    const country = await Country
        .where({ id })
        .first();

    if (!country) {
        throw new ApiError(404, 'Country not found');
    }

    if (country.isActive === isActive) {
        throw new ApiError(
            400,
            `Country is already ${isActive ? 'active' : 'inactive'}`
        );
    }

    return await Country
        .where({ id })
        .update({ isActive });
};
