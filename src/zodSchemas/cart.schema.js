import { z } from "zod";

export const cartSchema = z.object({
    customerId: z.string().nonempty().nonoptional(),

    products: z.array(z.object(
        {
            productId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId"),
            quantity: z.number().nonoptional().minValue(0)
        }
    ))
});