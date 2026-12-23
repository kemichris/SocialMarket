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

// Get Services with Pagination and Filters
export const getServices = async (
    page = 1,
    limit = 10,
    filters = {}
) => {
    const { search, type, isActive } = filters;

    const where = {};

    if (type) {
        where.type = type;
    }

    if (isActive !== undefined) {
        where.isActive = isActive;
    }

    // Retrieve services
    let services = await Service
        .where(where)
        .orderBy((s) => s.createdAt.desc())
        .all();

    // Apply search
    if (search) {
        const searchTerm = search.toLowerCase();

        services = services.filter((service) =>
            service.name.toLowerCase().includes(searchTerm) ||
            service.slug.toLowerCase().includes(searchTerm)
        );
    }

    // Retrieve service-country relationships
    const serviceCountries = await ServiceCountry.all();

    // Count countries for each service
    const countryCounts = {};

    for (const item of serviceCountries) {
        countryCounts[item.serviceId] =
            (countryCounts[item.serviceId] || 0) + 1;
    }

    // Attach country count to each service
    const servicesWithCountries = services.map((service) => ({
        ...service,
        countries: countryCounts[service.id] || 0,
    }));

    // Pagination
    const total = servicesWithCountries.length;
    const offset = (page - 1) * limit;

    const paginatedServices = servicesWithCountries.slice(
        offset,
        offset + limit
    );

    return {
        services: paginatedServices,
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
        .update(data);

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
        .update({
            isActive: false,
        });

    return deletedService;
};

// Get countries associated with a service.
export const getServiceCountries = async (serviceId) => {
    const service = await Service
        .where({ id: serviceId })
        .first();

    if (!service) {
        throw new ApiError(404, 'Service not found');
    }

    const serviceCountries = await ServiceCountry
        .where({ serviceId })
        .all();

    const countries = await Promise.all(
        serviceCountries.map(async (serviceCountry) => {
            const country = await Country
                .where({ id: serviceCountry.countryId })
                .first();

            return {
                id: serviceCountry.id,
                serviceId: serviceCountry.serviceId,
                countryId: serviceCountry.countryId,
                isActive: serviceCountry.isActive,
                country,
            };
        })
    );

    return countries;
};


// Activate or deactivate a country for a service.
export const updateServiceCountryStatus = async (serviceId, countryId, isActive) => {
    const service = await Service
        .where({ id: serviceId })
        .first();

    if (!service) {
        throw new ApiError(404, 'Service not found');
    }

    const country = await Country
        .where({ id: countryId })
        .first();

    if (!country) {
        throw new ApiError(404, 'Country not found');
    }

    if (isActive && !country.isActive) {
        throw new ApiError(400, 'Cannot activate a service country when the country is globally inactive');
    }

    const serviceCountry = await ServiceCountry
        .where({ serviceId, countryId })
        .first();

    if (!serviceCountry) {
        throw new ApiError(404, 'Service-country relationship not found');
    }

    if (serviceCountry.isActive === isActive) {
        throw new ApiError(400, `Service country is already ${isActive ? 'active' : 'inactive'}`);
    }

    const updatedServiceCountry = await ServiceCountry
        .where({ id: serviceCountry.id })
        .update({ isActive });

    return {
        ...updatedServiceCountry,
        country,
    };
};

// Get service associated with countries
export const getCountryServices = async (countryId) => {
    const serviceCountries = await ServiceCountry
        .where({ countryId, isActive: true })
        .all();

    const services = await Service
        .where({ isActive: true })
        .all();

    const serviceIds = new Set(
        serviceCountries.map((item) => item.serviceId)
    );

    return services
        .filter((service) => serviceIds.has(service.id))
        .map((service) => ({
            id: service.id,
            name: service.name,
            icon: service.icon,
            countryId,
        }));
};