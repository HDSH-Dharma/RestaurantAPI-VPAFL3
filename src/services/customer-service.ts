import { prismaClient } from "../utils/database-util";
import { CreateCustomerRequest, UpdateCustomerRequest } from "../models/requests/customer-request";
import { ResponseError } from "../error/response-error";

export class CustomerService {
    static async create(request: CreateCustomerRequest) {
        return await prismaClient.customer.create({
            data: request
        });
    }

    static async getAll() {
        return await prismaClient.customer.findMany();
    }

    static async update(id: number, request: UpdateCustomerRequest) {
        const check = await prismaClient.customer.findUnique({ where: { id } });
        if (!check) throw new ResponseError(404, "Customer not found");

        return await prismaClient.customer.update({
            where: { id },
            data: request
        });
    }

    static async delete(id: number) {
        const check = await prismaClient.customer.findUnique({ where: { id } });
        if (!check) throw new ResponseError(404, "Customer not found");

        return await prismaClient.customer.delete({ where: { id } });
    }
}