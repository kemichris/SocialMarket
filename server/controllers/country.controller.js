import * as countryServices from '../services/country.service.js';

// Create Country
export const createCountry = async (req, res, next) => {
    try {
        const country = await countryServices.createCountry(req.validatedData);

        res.status(201).json({
            success: true,
            message: 'Country created successfully',
            data: country,
        });
    } catch (error) {
        next(error);
    }
};

// Get All Countries
export const getCountries = async (req, res, next) => {
    try {
        const { page, limit, search, isActive } = req.validatedData;

        const result = await countryServices.getCountries(page, limit, {
            search,
            isActive: isActive === undefined ? undefined : isActive === 'true',
        });

        res.status(200).json({
            success: true,
            message: 'Countries retrieved successfully',
            data: result.countries,
            pagination: result.pagination,
        });
    } catch (error) {
        next(error);
    }
};

// Get all active countries for buying numbers
export const getAllActiveCountries = async (req, res, next) => {
    try {
        const countries = await countryServices.getAllActiveCountries();

        res.status(200).json({
            success: true,
            message: 'Countries retrieved successfully',
            data: countries,
        });
    } catch (error) {
        next(error);
    }
};


// Get Country By ID
export const getCountryById = async (req, res, next) => {
    try {
        const country = await countryServices.getCountryById(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Country retrieved successfully',
            data: country,
        });
    } catch (error) {
        next(error);
    }
};

// Update Country
export const updateCountry = async (req, res, next) => {
    try {
        const country = await countryServices.updateCountry(
            req.params.id,
            req.validatedData
        );

        res.status(200).json({
            success: true,
            message: 'Country updated successfully',
            data: country,
        });
    } catch (error) {
        next(error);
    }
};

// Activate or Deactivate Country
export const updateCountryStatus = async (req, res, next) => {
    try {
        const country = await countryServices.updateCountryStatus(
            req.params.id,
            req.validatedData.isActive
        );

        res.status(200).json({
            success: true,
            message: `Country ${req.validatedData.isActive ? 'activated' : 'deactivated'} successfully`,
            data: country,
        });
    } catch (error) {
        next(error);
    }
};
