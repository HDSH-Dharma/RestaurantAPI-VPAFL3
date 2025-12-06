import { Request, Response, NextFunction } from "express";
import { OrderService } from "../services/order-service";
import { OrderValidation } from "../validations/order-validation";
import { toOrderResponse, toOrderResponseList } from "../models/responses/order-response";

export class OrderController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request = OrderValidation.CREATE.parse(req.body);
            const data = await OrderService.create(request);
            res.status(201).json({ data: toOrderResponse(data) });
        } catch (e) { next(e); }
    }

    static async list(req: Request, res: Response, next: NextFunction) {
        try {
            const filters = {
                customerId: req.query.customerId ? Number(req.query.customerId) : undefined,
                restaurantId: req.query.restaurantId ? Number(req.query.restaurantId) : undefined
            };
            const data = await OrderService.getAll(filters);
            res.status(200).json({ data: toOrderResponseList(data) });
        } catch (e) { next(e); }
    }
}