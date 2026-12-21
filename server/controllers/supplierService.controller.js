import * as supplierServiceServices from '../services/supplierService.service.js';

// Get All Supplier Services
export const getSupplierServices = async (req, res, next) => {
    try {
        const {
            page,
            limit,
            supplierId,
            serviceId,
            countryId,
            isAvailable,
        } = req.validatedData;

        const result = await supplierServiceServices.getSupplierServices(
            page,
            limit,
            {
                supplierId,
                serviceId,
                countryId,
                isAvailable: isAvailable === undefined
                    ? undefined
                    : isAvailable === 'true',
            }
        );

        res.status(200).json({
            success: true,
            message: 'Supplier service offers retrieved successfully',
            data: result.supplierServices,
            pagination: result.pagination,
        });
    } catch (error) {
        next(error);
    }
};

// Get Supplier Service By ID
export const getSupplierServiceById = async (req, res, next) => {
    try {
        const supplierService =
            await supplierServiceServices.getSupplierServiceById(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Supplier service offer retrieved successfully',
            data: supplierService,
        });
    } catch (error) {
        next(error);
    }
};

// Update Supplier Service
export const updateSupplierService = async (req, res, next) => {
    try {
        const supplierService =
            await supplierServiceServices.updateSupplierService(
                req.params.id,
                req.validatedData
            );

        res.status(200).json({
            success: true,
            message: 'Supplier service offer updated successfully',
            data: supplierService,
        });
    } catch (error) {
        next(error);
    }
};