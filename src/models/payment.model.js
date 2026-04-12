import { Schema, model } from "mongoose";

const paymentSchema = new Schema({
    orderId: {
        type: Schema.Types.ObjectId,
        ref: 'Order',
        required: true
    },
    paymentMethod: {
        type: String,
        required: true,
        enum: ['COD', 'Online Payment'],
    },
    paymentAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    transactionStatus: {
        type: String,
        required: true,
        enum: ['Pending', 'Completed', 'Failed'],
    },
    transactionId: {
        type: String,
        required: true,
        unique: true,
    },
    transactionDate: {
        type: Date,
        required: true,
    },
}, { timestamps: true });

export default model('Payment', paymentSchema);