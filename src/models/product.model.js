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
        required: true,
        min: 0
    },
    price: {
        type: Number,
        required: true,
        min: 0,
        set: v => Math.round(v * 100) / 100,
        validate: {
            validator: function(v) {
                return /^\d+(\.\d{1,2})?$/.test(v.toString());
            },
            message: props => `${props.value} is not a valid price (max 2 decimal places)!`
        }
    },
    avg_rating: {
        type: Number,
        required: true,
        min: 0,
        max: 5,
        set: v => Math.round(v * 10) / 10,
        validate: {
            validator: function(v) {
                return /^\d+(\.\d{1})?$/.test(v.toString());
            },
            message: props => `${props.value} is not a valid rating (max 1 decimal place)!`
        }
    },
    isActive: {
        type: Boolean,
        default: true
    },
}, { timestamps: true });

export default model('Product', productSchema);