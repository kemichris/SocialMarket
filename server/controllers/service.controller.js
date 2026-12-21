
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
