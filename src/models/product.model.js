import { Schema, model } from "mongoose";

const productSchema = new Schema({
    productId: {
        type: String,
        required: true,
        unique: true
    },
    productName: {
        type: String,
        required: true,
        trim: true
    },
    imagePublicId: {
        type: String,
        required: false
    },
    imageUrl: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    stockQuantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    avg_rating: {
        type: Number,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
}, { timestamps: true });

export default model('Product', productSchema);