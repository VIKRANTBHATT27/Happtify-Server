import { z } from "zod";

export const addressSchema = z.object({
    customerId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId"),

    houseNumber: z.number().nonoptional(),

    street: z.string().trim().nonempty().nonoptional(),

    landmark: z.string().trim().optional(),

    city: z.string().trim().nonempty().nonoptional(),
    state: z.string().trim().nonempty().nonoptional(),

    pincode: z.string().regex(/^[1-9][0-9]{5}$/, "invalid pincode"),
 
    isDefault: z.boolean().default(true)
});


