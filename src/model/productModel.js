import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    stockCode: String,
    category: String,
    image: String,
    totalSold: Number,
    rating: Number
});

const Product = mongoose.model('Product', productSchema);
export default Product;