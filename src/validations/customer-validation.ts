import { z } from "zod";

export class CustomerValidation {
    static readonly CREATE = z.object({
        name: z
            .string({ 
                error: "Name is required!"
             })
            .min(1, { 
                    message: "Name cannot be empty!" 
                }),
        phoneNumber: z
            .string({ 
                error: "Phone number is required!" 
            })
            .min(3, { 
                message: "Phone number must be at least 3 digits!" 
            })
            .max(20, { 
                message: "Phone number is too long!" 
            }),
    });

    static readonly UPDATE = z.object({
        name: z.string().min(1).optional(),
        phoneNumber: z.string().min(3).optional(),
    });
}