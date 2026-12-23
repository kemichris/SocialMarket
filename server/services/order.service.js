import {
    User,
    Service,
    VirtualNumber,
    SMSMessage,
    Order,
} from "../prisma/model.js";

import ApiError from "../utils/apiError.utils.js";
import { koboToNaira } from "../utils/money.utils.js";

export const getNumberOrders = async (userId, page = 1, limit = 10) => {
    if (!userId) {
        throw new ApiError(400, 'User ID is required.');
    }

    const user = await User.where({ id: userId }).first();

    if (!user) {
        throw new ApiError(404, 'User not found.');
    }

    const offset = (page - 1) * limit;

    const where = {
        userId,
        status: 'COMPLETED',
    };

    const [orders, total] = await Promise.all([
        Order.where(where)
            .orderBy((order) => order.createdAt.desc())
            .offset(offset)
            .limit(limit)
            .all(),

        Order.where(where)
            .aggregate((aggregate) => ({
                total: aggregate.count(),
            })),
    ]);

    const orderDetails = await Promise.all(
        orders.map(async (order) => {
            const [service, virtualNumber] = await Promise.all([
                Service.where({ id: order.serviceId }).first(),
                VirtualNumber.where({ orderId: order.id }).first(),
            ]);

            let messages = [];

            if (virtualNumber) {
                messages = await SMSMessage.where({
                    virtualNumberId: virtualNumber.id,
                })
                    .orderBy((message) => message.receivedAt.desc())
                    .all();
            }

            return {
                id: order.id,
                reference: order.reference,
                service: service?.name ?? null,
                phoneNumber: virtualNumber?.phoneNumber ?? null,
                activationCode: messages[0]?.code ?? null,
                amount: koboToNaira(order.sellingPrice),
                status: order.status,
                date: order.createdAt,
                completedAt: order.completedAt,
            };
        })
    );

    return {
        orders: orderDetails,
        pagination: {
            total: total.total,
            page,
            limit,
            totalPages: Math.ceil(total.total / limit),
        },
    };
};