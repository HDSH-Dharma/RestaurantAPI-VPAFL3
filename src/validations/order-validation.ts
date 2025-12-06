import { z } from "zod";

export class OrderValidation {
    static readonly CREATE = z.object({
        customerId: z
            .number({ 
                error: "Customer ID is required!" 
            })
            .int(),
        restaurantId: z
            .number({ 
                error: "Restaurant ID is required!" 
            })
            .int(),
        itemAmount: z
            .number({ 
                error: "Item amount is required!" 
            })
            .int()
            .min(1, { 
                message: "You must order at least 1 item!" 
            }),
    });

    // Validations for Query Parameters (Optional but good for safety)
    static readonly FILTER = z.object({
        customerId: z.string().transform(Number).optional(),
        restaurantId: z.string().transform(Number).optional()
    });
}