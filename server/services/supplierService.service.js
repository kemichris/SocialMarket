import {
    SupplierService,
    Supplier,
    Service,
    Country,
} from '../prisma/model.js';

import ApiError from '../utils/apiError.utils.js';

// Get related records for a supplier offer.
const getSupplierServiceDetails = async (supplierService) => {
    const [supplier, service, country] = await Promise.all([
        Supplier.where({ id: supplierService.supplierId }).first(),
        Service.where({ id: supplierService.serviceId }).first(),
        Country.where({ id: supplierService.countryId }).first(),
    ]);

    return {
        ...supplierService,
        supplier,
        service,
        country,
    };
};

// Get Supplier Services
export const getSupplierServices = async (page = 1, limit = 10, filters = {}) => {
    const { supplierId, serviceId, countryId, isAvailable } = filters;

    const where = {};

    if (supplierId) where.supplierId = supplierId;
    if (serviceId) where.serviceId = serviceId;
    if (countryId) where.countryId = countryId;

    if (isAvailable !== undefined) {
        where.isAvailable = isAvailable;
    }

    const supplierServices = await SupplierService
        .where(where)
        .orderBy((s) => s.createdAt.desc())
        .all();

    const total = supplierServices.length;
    const offset = (page - 1) * limit;
    const paginatedServices = supplierServices.slice(offset, offset + limit);

    const data = await Promise.all(
        paginatedServices.map(getSupplierServiceDetails)
    );

    return {
        supplierServices: data,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// Get Supplier Service By ID
export const getSupplierServiceById = async (id) => {
    const supplierService = await SupplierService
        .where({ id })
        .first();

    if (!supplierService) {
        throw new ApiError(404, 'Supplier service offer not found');
    }

    return getSupplierServiceDetails(supplierService);
};

// Update Supplier Service
export const updateSupplierService = async (id, data) => {
    const existingSupplierService = await SupplierService
        .where({ id })
        .first();

    if (!existingSupplierService) {
        throw new ApiError(404, 'Supplier service offer not found');
    }

    const updatedSupplierService = await SupplierService
        .where({ id })
        .update(data);

    return getSupplierServiceDetails(updatedSupplierService);
};