import { Schema, model } from "mongoose";

const customerSchema = new Schema({
    customerId: {
        type: String,
        required: true,
        unique: true
    },
    customerName: {
        type: String,
        required: true,
        trim: true
    },
    emailId: {
        type: String,
        required: true,
        unique: true
    },
    passwordHash: {
        type: String,
        required: true,
    },
    addressId: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Address',
            required: true
        }
    ],
    phoneNumber: {
        type: String,
        required: true,
        unique: true
    },
    pfpUrl: {
        type: String,
        required: false,
        default: "../../public/"        //take image from public folder of default avatar
    },
    isActive: {
        type: Boolean,
        default: true
    },
}, { timestamps: true });

export default model('Customer', customerSchema);