import { z } from "zod";

export const createCustomer = z.object({
    customerId: z.string().nonempty().nonoptional(),

    customerName: z.string().min(1).max(60).trim().nonoptional(),
    emailId: z.string().regex(/^\S+@\S+\.\S+$/, "Invalid email"),

    passwordHash: z.string()
        .min(8, "Password must be at least 8 characters long")
        .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/, "Invalid Password"),

    addressId: z.array(
        z.object(
            z.string().regex(/^[a-f\d]{24}$/i, "Invalid ObjectId")
        )
    ),

    phoneNumber: z.string()
        .regex(/^\+?[1-9]\d{9,14}$/, "Phone number must be 10 digits"),
    pfpUrl: z.string().default('../../public/default-pfp.jpeg'),
    isActive: z.boolean().default(true)
});

export const loginCustomer = z.object({
    emailId: z.string().regex(/^\S+@\S+\.\S+$/, "Invalid email"),

    passwordHash: z.string()
        .min(8, "Password must be at least 8 characters long")
        .regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}$/, "Invalid Password"),
});