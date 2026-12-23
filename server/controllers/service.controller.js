
import * as serviceServices from '../services/service.service.js';

// Create Service
export const createService = async (req, res, next) => {
    try {
        const service = await serviceServices.createService(req.validatedData);

        res.status(201).json({
            success: true,
            message: 'Service created successfully',
            data: service,
        });
    } catch (error) {
        next(error);
    }
};

// Get All Services
export const getServices = async (req, res, next) => {
    try {
        const { page, limit, search, type, isActive } =
            req.validatedData;

        const result = await serviceServices.getServices(
            page,
            limit,
            {
                search,
                type,
                isActive: isActive === undefined
                    ? undefined
                    : isActive === 'true',
            }
        );

        res.status(200).json({
            success: true,
            message: 'Services retrieved successfully',
            data: result.services,
            pagination: result.pagination,
        });
    } catch (error) {
        next(error);
    }
};

// Get Service By ID
export const getServiceById = async (req, res, next) => {
    try {
        const service = await serviceServices.getServiceById(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Service retrieved successfully',
            data: service,
        });
    } catch (error) {
        next(error);
    }
};

// Update Service
export const updateService = async (req, res, next) => {
    try {
        const service = await serviceServices.updateService(
            req.params.id,
            req.validatedData
        );

        res.status(200).json({
            success: true,
            message: 'Service updated successfully',
            data: service,
        });
    } catch (error) {
        next(error);
    }
};

// Delete Service (Soft Delete)
export const deleteService = async (req, res, next) => {
    try {
        const service = await serviceServices.deleteService(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Service deactivated successfully',
            data: service,
        });
    } catch (error) {
        next(error);
    }
};

// Get countries associated with a service.
export const getServiceCountries = async (req, res, next) => {
    try {
        const countries = await serviceServices.getServiceCountries(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: 'Service countries retrieved successfully',
            data: countries,
        });
    } catch (error) {
        next(error);
    }
};

// Activate or deactivate a service country.
export const updateServiceCountryStatus = async (req, res, next) => {
    try {
        const { isActive } = req.validatedData;

        const serviceCountry = await serviceServices.updateServiceCountryStatus(
            req.params.id,
            req.params.countryId,
            isActive
        );

        res.status(200).json({
            success: true,
            message: `Service country ${isActive ? 'activated' : 'deactivated'} successfully`,
            data: serviceCountry,
        });
    } catch (error) {
        next(error);
    }
};

// Get services available in a country
export const getCountryServices = async (req, res, next) => {
    try {
        const { countryId } = req.params;

        const services = await serviceServices.getCountryServices(countryId);

        res.status(200).json({
            success: true,
            message: 'Country services retrieved successfully',
            data: services,
        });
    } catch (error) {
        console.error('GET COUNTRY SERVICES ERROR:', error);
        next(error);
    }
};
