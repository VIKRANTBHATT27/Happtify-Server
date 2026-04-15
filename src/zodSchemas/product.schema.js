import { z } from "zod";

export const productSchema = z.object({
    productId: z.string().nonempty().nonoptional(),

    productName: z.string().nonempty().nonoptional().trim(),

    imageUrl: z.string().nonempty().nonoptional().trim(),

    category: z.string().nonempty().nonoptional().trim(),

    description: z.string().nonempty().nonoptional().trim(),

    stockQuantity: z.number().minValue(0).nonoptional(),

    price: z.number()
        .min(0, "Price cannot be negative")
        .transform(v => Math.round(v * 100) / 100)
        .refine(v => /^\d+(\.\d{1,2})?$/.test(v.toString()), {
            message: "Price can have max 2 decimal places"
        }),

    avg_rating: z.number()
        .min(0, "Rating cannot be negative")
        .max(5, "Rating cannot exceed 5")
        .transform(v => Math.round(v * 10) / 10)
        .refine(v => /^\d+(\.\d{1})?$/.test(v.toString()), {
            message: "Rating can have max 1 decimal place"
        }),

    isActive: z.boolean().default(true)
});