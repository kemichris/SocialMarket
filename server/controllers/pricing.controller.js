
import * as pricingServices from '../services/pricing.service.js';

// Create Global Pricing Rule.
export const createPricingRule = async (req, res, next) => {
    try {
        const pricingRule = await pricingServices.createPricingRule(
            req.validatedData
        );

        res.status(201).json({
            success: true,
            message: 'Global pricing rule created successfully',
            data: pricingRule,
        });
    } catch (error) {
        next(error);
    }
};

// Get Global Pricing Rule.
export const getPricingRule = async (req, res, next) => {
    try {
        const pricingRule = await pricingServices.getPricingRule();

        res.status(200).json({
            success: true,
            message: 'Global pricing rule retrieved successfully',
            data: pricingRule,
        });
    } catch (error) {
        next(error);
    }
};

// Get pricing history
export const getPricingHistory = async (req, res, next) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(
            100,
            Math.max(1, Number(req.query.limit) || 10)
        );

        const result = await pricingServices.getPricingHistory(
            page,
            limit
        );

        res.status(200).json({
            success: true,
            message: 'Pricing history retrieved successfully.',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

// Update Global Pricing Rule.
export const updatePricingRule = async (req, res, next) => {
    try {
        const result = await pricingServices.updatePricingRule(
            req.validatedData,
            req.user.id
        );

        res.status(200).json({
            success: true,
            message: 'Global pricing rule updated successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};

// Activate or Deactivate Global Pricing Rule.
export const updatePricingRuleStatus = async (req, res, next) => {
    try {
        const { isActive } = req.validatedData;

        const pricingRule = await pricingServices.updatePricingRuleStatus(
            isActive
        );

        res.status(200).json({
            success: true,
            message: `Global pricing rule ${isActive ? 'activated' : 'deactivated'} successfully`,
            data: pricingRule,
        });
    } catch (error) {
        next(error);
    }
};

// Calculate Service Price.
export const calculateServicePrice = async (req, res, next) => {
    try {
        const { serviceId, countryId } = req.params;

        const pricing = await pricingServices.calculateServicePrice(
            serviceId,
            countryId
        );

        res.status(200).json({
            success: true,
            message: 'Service price calculated successfully',
            data: pricing,
        });
    } catch (error) {
        next(error);
    }
};


// Get Catalogue Management
export const getCatalogueManagement = async (req, res, next) => {
    try {
        const { page, limit, search } = req.validatedData;

        const result = await pricingServices.getCatalogueManagement(
            page,
            limit,
            search
        );

        res.status(200).json({
            success: true,
            message: 'Catalogue retrieved successfully',
            data: result.catalogue,
            pagination: result.pagination,
        });
    } catch (error) {
        next(error);
    }
};

// Get live service price
export const getLiveServicePrice = async (req, res, next) => {
    try {
        const { serviceId, countryId } = req.params;

        const result = await pricingServices.getLiveServicePrice(
            serviceId,
            countryId
        );

        res.status(200).json({
            success: true,
            message: 'Live service price retrieved successfully',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};