import { Request, Response, NextFunction } from "express";
import { CustomerService } from "../services/customer-service";
import { CustomerValidation } from "../validations/customer-validation";
import { toCustomerResponse, toCustomerResponseList } from "../models/responses/customer-response";

export class CustomerController {
    static async create(req: Request, res: Response, next: NextFunction) {
        try {
            const request = CustomerValidation.CREATE.parse(req.body);
            const data = await CustomerService.create(request);
            res.status(201).json({ data: toCustomerResponse(data) });
        } catch (e) { next(e); }
    }

    static async list(req: Request, res: Response, next: NextFunction) {
        try {
            const data = await CustomerService.getAll();
            res.status(200).json({ data: toCustomerResponseList(data) });
        } catch (e) { next(e); }
    }

    static async update(req: Request, res: Response, next: NextFunction) {
        try {
            const id = Number(req.params.id);
            const request = CustomerValidation.UPDATE.parse(req.body);
            const data = await CustomerService.update(id, request);
            res.status(200).json({ data: toCustomerResponse(data) });
        } catch (e) { next(e); }
    }

    static async delete(req: Request, res: Response, next: NextFunction) {
        try {
            await CustomerService.delete(Number(req.params.id));
            res.status(200).json({ data: "OK", message: "Customer deleted" });
        } catch (e) { next(e); }
    }
}