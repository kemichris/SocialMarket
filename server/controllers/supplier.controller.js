
import * as supplierServices from '../services/supplier.service.js';
import { syncFiveSimBalance } from '../integrations/fiveSim/fivesim.balance.js';

// Create supplier.
export const createSupplier = async (req, res, next) => {
    try {
        const supplier = await supplierServices.createSupplier(
            req.validatedData
        );

        res.status(201).json({
            success: true,
            message: 'Supplier created successfully.',
            data: supplier,
        });
    } catch (error) {
        next(error);
    }
};

// Get all suppliers.
export const getSuppliers = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const result = await supplierServices.getSuppliers(page, limit);

        res.status(200).json({
            success: true,
            message: 'Suppliers retrieved successfully.',
            data: result.suppliers,
            pagination: result.pagination,
        });
    } catch (error) {
        next(error);
    }
};
// Get supplier by ID.
export const getSupplierById = async (req, res, next) => {
    try {
        const supplier = await supplierServices.getSupplierById(
            req.params.id
        );

        res.status(200).json({
            success: true,
            message: 'Supplier retrieved successfully.',
            data: supplier,
        });
    } catch (error) {
        next(error);
    }
};

// Update supplier.
export const updateSupplier = async (req, res, next) => {
    try {
        const supplier = await supplierServices.updateSupplier(
            req.params.id,
            req.validatedData
        );

        res.status(200).json({
            success: true,
            message: 'Supplier updated successfully.',
            data: supplier,
        });
    } catch (error) {
        next(error);
    }
};

// Update supplier credentials.
export const updateSupplierCredentials = async (req, res, next) => {
    try {
        const supplier = await supplierServices.updateSupplierCredentials(
            req.params.id,
            req.validatedData
        );

        res.status(200).json({
            success: true,
            message: 'Supplier credentials updated successfully.',
            data: supplier,
        });
    } catch (error) {
        next(error);
    }
};

// Synchronize the 5SIM supplier balance.
export const syncSupplierBalance = async (req, res, next) => {
    try {
        const supplier = await syncFiveSimBalance();

        res.status(200).json({
            success: true,
            message: 'Supplier balance synchronized successfully.',
            data: supplier,
        });
    } catch (error) {
        next(error);
    }
};

// delete supplier by ID.
export const deleteSupplier = async (req, res, next) => {
    try {
        await supplierServices.deleteSupplier(req.params.id);

        res.status(204).json({
            success: true,
            message: 'Supplier deleted successfully.',
        });
    } catch (error) {
        next(error);
    }
}
