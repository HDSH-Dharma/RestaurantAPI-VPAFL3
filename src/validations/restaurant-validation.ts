import { z } from "zod";

export class RestaurantValidation {
    static readonly CREATE = z.object({
        name: z
            .string({ 
                error: "Restaurant name is required!" 
            })
            .min(1, { 
                message: "Restaurant name cannot be empty!" 
            }),
        description: z
            .string({ 
                error: "Description is required!" 
            })
            .min(1, {
                message: "Description cannot be empty!"
            }),
        isOpen: z
            .boolean({
                error: "isOpen status must be a boolean!"
            })
            .optional() // Defaults to true in logic if undefined
    });

    static readonly UPDATE= z.object({
        name: z.string().min(1).optional(),
        description: z.string().min(1).optional(),
        isOpen: z.boolean().optional()
    });
}