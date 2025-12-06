import { prismaClient } from "../utils/database-util";
import { CreateRestaurantRequest, UpdateRestaurantRequest } from "../models/requests/restaurant-request";
import { ResponseError } from "../error/response-error";

export class RestaurantService {
    static async create(request: CreateRestaurantRequest) {
        return await prismaClient.restaurant.create({
            data: {
                ...request,
                isOpen: request.isOpen ?? true
            }
        });
    }

    static async getAll() {
        return await prismaClient.restaurant.findMany();
    }

    static async update(id: number, request: UpdateRestaurantRequest) {
        const check = await prismaClient.restaurant.findUnique({ where: { id } });
        if (!check) throw new ResponseError(404, "Restaurant not found");

        return await prismaClient.restaurant.update({
            where: { id },
            data: request
        });
    }

    static async delete(id: number) {
        const check = await prismaClient.restaurant.findUnique({ where: { id } });
        if (!check) throw new ResponseError(404, "Restaurant not found");

        return await prismaClient.restaurant.delete({ where: { id } });
    }
}