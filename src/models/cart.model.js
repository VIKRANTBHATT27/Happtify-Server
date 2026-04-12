import { Schema, model } from "mongoose";


const cartSchema = new Schema({
    customerId: {
        type: Schema.Types.ObjectId,
        ref: 'Customer',
        required: true
    },
    products: [
        {
            productId: {
                type: Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                min: 0
            },
            netPrice: {
                type: Number,
                required: true,
                min: 0,
            }
        }
    ],
    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },
}, { timestamps: true });

export default model('Cart', cartSchema);