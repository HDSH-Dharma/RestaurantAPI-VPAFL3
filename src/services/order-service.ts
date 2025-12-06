import { prismaClient } from "../utils/database-util";
import { CreateOrderRequest, OrderFilterRequest } from "../models/requests/order-request";
import { ResponseError } from "../error/response-error";

export class OrderService {
    static async create(request: CreateOrderRequest) {
        const customer = await prismaClient.customer.findUnique({ where: { id: request.customerId }});
        if (!customer) throw new ResponseError(404, "Customer not found");

        const restaurant = await prismaClient.restaurant.findUnique({ where: { id: request.restaurantId }});
        if (!restaurant) throw new ResponseError(404, "Restaurant not found");

        const calculatedETA = (request.itemAmount * 10) + 10;

        return await prismaClient.order.create({
            data: {
                customerId: request.customerId,
                restaurantId: request.restaurantId,
                itemAmount: request.itemAmount,
                eta: calculatedETA
            },
            include: {
                customer: true,
                restaurant: true
            }
        });
    }

    static async getAll(filters: OrderFilterRequest) {
        return await prismaClient.order.findMany({
            where: {
                customerId: filters.customerId,
                restaurantId: filters.restaurantId
            },
            include: { 
                customer: true,
                restaurant: true
            },
            orderBy: {
                orderTime: 'desc'
            }
        });
    }
}