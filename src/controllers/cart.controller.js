import mongoose from "mongoose";
import cartModel from "../models/cart.model.js";
import customerModel from "../models/customer.model.js";
import productModel from "../models/product.model.js";

export const handleCreateCart = async (req, res) => {
    const { customerId, products } = req.parsedBody;

    if (!customerId || !mongoose.isValidObjectId(customerId))
        return res.status(400).json({ error: "customerId not provided" });

    if (!Array.isArray(products) || products.length === 0) {
        return res.status(400).json({ err: "products are required" });
    }

    try {
        const customer = await customerModel.findOne({ customerId });

        if (!customer) return res.status(400).json({ err: "invalid customerId, no customer exist with this Id" });

        const productIds = products.map((item) => item.productId);

        const productDocs = await productModel.find({ _id: { $in: productIds } }).select("_id price");

        const productPriceMap = new Map(productDocs.map((product) => [product._id.toString(), product.price]));

        const cartProducts = [];
        let totalPrice = 0;

        for (const item of products) {
            const price = productPriceMap.get(item.productId.toString());

            if (price === undefined) {
                return res.status(400).json({ err: `invalid productId: ${item.productId}` });
            }

            const netPrice = price * item.quantity;
            totalPrice += netPrice;

            cartProducts.push({
                productId: item.productId,
                quantity: item.quantity,
                netPrice
            });
        }

        const cart = await cartModel.create({
            customerId,
            products: cartProducts,
            totalPrice
        });

        return res.status(201).json({ msg: "successfully cart created", Id: cart._id });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};
export const handleUpdateCart = async (req, res) => {
    const cartId = req.params.Id;

    if (!cartId || !mongoose.isValidObjectId(cartId))
        return res.status(400).json({ error: "invalid cartId" });

    const { customerId, products } = req.parsedBody;

    if (!customerId || !mongoose.isValidObjectId(customerId))
        return res.status(400).json({ error: "customerId not provided" });

    if (!Array.isArray(products) || products.length === 0) {
        return res.status(400).json({ err: "products are required" });
    }

    try {
        const customer = await customerModel.findOne({ customerId });

        if (!customer) return res.status(400).json({ err: "invalid customerId, no customer exist with this Id" });

        const cart = await cartModel.findById(cartId);

        if (!cart) return res.status(400).json({ error: "no cart found with this Id" });

        const productIds = products.map((p) => p.productId);

        const productDocs = await productModel.find({ _id: { $in: productIds } }).select("_id price");

        const productPriceMap = new Map(productDocs.map((p) => [p._id.toString(), p.price]));

        const computedProducts = [];
        let totalPrice = 0;

        for (const item of products) {
            const price = productPriceMap.get(item.productId.toString());

            if (price === undefined) {
                return res.status(400).json({ err: `invalid productId: ${item.productId}` });
            }

            const netPrice = price * item.quantity;
            totalPrice += netPrice;

            computedProducts.push({
                productId: item.productId,
                quantity: item.quantity,
                netPrice,
            });
        }

        const updated = await cartModel.findByIdAndUpdate(
            Id,
            {
                customerId,
                products: computedProducts,
                totalPrice
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        return res.status(200).json({ msg: "cart updated", cart: updated });

    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};