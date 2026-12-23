import * as orderService from '../services/order.service.js';

export const getNumberOrders = async (req, res, next) => {
    try {
        const page = Math.max(
            1,
            Number.parseInt(req.query.page, 10) || 1
        );

        const limit = Math.min(
            100,
            Math.max(1, Number.parseInt(req.query.limit, 10) || 10)
        );

        const result = await orderService.getNumberOrders(
            req.user.id,
            page,
            limit
        );

        res.status(200).json({
            success: true,
            message: 'Number order history retrieved successfully.',
            data: result,
        });
    } catch (error) {
        next(error);
    }
};