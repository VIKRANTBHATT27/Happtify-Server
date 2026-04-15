import { z } from "zod";

export const orderSchema = z.object({
    customerId: z.string().nonempty().nonoptional(),

    cartId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId"),

    addressId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId"),

    paymentMethod: z.enum(['COD', 'Online Payment']).nonoptional(),

    orderStatus: z.enum(['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']).nonoptional(),

    orderStatus: z.enum(['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']).nonoptional(),

    isActive: z.boolean().default(true).nonoptional()
});