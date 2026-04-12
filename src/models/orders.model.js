import { Schema, model } from "mongoose";


const orderSchema = new Schema({
    customerId: {
        type: Schema.Types.ObjectId,
        ref: 'Customer',
        required: true
    },
    cartId: {
        type: Schema.Types.ObjectId,
        ref: 'Cart',
        required: true
    },
    addressId: {
        type: Schema.Types.ObjectId,
        ref: 'Address',
        required: true
    },
    paymentMethod: {
        type: String,
        required: true,
        enum: ['COD', 'Online Payment'],
    },
    totalAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    orderStatus: {
        type: String,
        required: true,
        enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'],
    },
    orderStatus: {
        type: String,
        required: true,
        enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'],
    },
    shippingDate: {
        type: Date,
        required: true,
    },
}, { timestamps: true });

export default model('Order', orderSchema);