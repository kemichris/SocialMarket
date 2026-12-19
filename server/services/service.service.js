import { Service, Country, ServiceCountry } from "../prisma/model.js";
import ApiError from '../utils/apiError.utils.js'

// Create Service
export const createService = async (data) => {
    const existingService = await Service
        .where({ slug: data.slug })
        .first();

    if (existingService) {
        throw new ApiError(409, 'A service with this slug already exists');
    }

    const service = await Service.create({
        name: data.name,
        slug: data.slug,
        type: data.type,
        description: data.description,
        icon: data.icon,
    });

    return service;
};

// Get Services
export const getServices = async (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;

    const [services, countResult] = await Promise.all([
        Service
            .orderBy((s) => s.createdAt.desc())
            .offset(offset)
            .limit(limit)
            .all(),

        Service.aggregate((a) => ({
            total: a.count(),
        })),
    ]);

    const total = countResult.total;

    return {
        services,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// Get service by id 
export const getServiceById = async (id) => {
    const service = await Service
        .where({ id })
        .first();

    if (!service) {
        throw new ApiError(404, 'Service not found');
    }

    return service;
};

// Update service 
export const updateService = async (id, data) => {
    const existingService = await Service
        .where({ id })
        .first();

    if (!existingService) {
        throw new ApiError(404, 'Service not found');
    }

    if (data.slug && data.slug !== existingService.slug) {
        const slugExists = await Service
            .where({ slug: data.slug })
            .first();

        if (slugExists) {
            throw new ApiError(409, 'A service with this slug already exists');
        }
    }

    const updatedService = await Service
        .where({ id })
        .updateFirst(data);

    return updatedService;
};


// Delete Service (Soft Delete)
export const deleteService = async (id) => {
    const existingService = await Service
        .where({ id })
        .first();

    if (!existingService) {
        throw new ApiError(404, 'Service not found');
    }

    if (!existingService.isActive) {
        throw new ApiError(400, 'Service is already inactive');
    }

    const deletedService = await Service
        .where({ id })
        .updateFirst({
            isActive: false,
        });

    return deletedService;
};