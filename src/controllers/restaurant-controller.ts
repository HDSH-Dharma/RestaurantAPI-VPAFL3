import { Request, Response, NextFunction } from "express";
import { RestaurantService } from "../services/restaurant-service";
import { RestaurantValidation } from "../validations/restaurant-validation";
import { toRestaurantResponse, toRestaurantResponseList } from "../models/responses/restaurant-response";

export class RestaurantController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request = RestaurantValidation.CREATE.parse(req.body);
            const data = await RestaurantService.create(request);
            res.status(201).json({ data: toRestaurantResponse(data) });
        } catch (e) { next(e); }
    }

    static async list(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await RestaurantService.getAll();
            res.status(200).json({ data: toRestaurantResponseList(data) });
        } catch (e) { next(e); }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const request = RestaurantValidation.UPDATE.parse(req.body);
            const data = await RestaurantService.update(id, request);
            res.status(200).json({ data: toRestaurantResponse(data) });
        } catch (e) { next(e); }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            await RestaurantService.delete(Number(req.params.id));
            res.status(200).json({ data: "OK", message: "Restaurant deleted" });
        } catch (e) { next(e); }
    }
}