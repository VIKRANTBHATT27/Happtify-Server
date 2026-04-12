import { Schema, model } from "mongoose";

const addressSchema = new Schema({
    customerId: {
        type: Schema.Types.ObjectId,
        ref: 'Customer',
        required: true
    },
    houseNumber: {
        type: Number,
        required: true,
    },
    street: {
        type: String,
        required: true,
        trim: true
    },
    landmark: {
        type: String,
        required: false,
        trim: true
    },
    city: {
        type: String,
        required: true,
        trim: true
    },
    state: {
        type: String,
        required: true,
        trim: true
    },
    pincode: {
        type: String,
        required: true,
        trim: true
    },
    isDefault: {
        type: Boolean,
        default: true
    },
});

export default model('Customer', addressSchema);