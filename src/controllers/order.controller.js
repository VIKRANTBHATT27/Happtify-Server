import mongoose from "mongoose";
import ordersModel from "../models/orders.model.js";
import cartModel from "../models/cart.model.js";
import addressModel from "../models/address.model.js";

export const handleCreateOrder = async (req, res) => {
    const { customerId, cartId, addressId } = req.parsedBody;

    if (!cartId || !mongoose.isValidObjectId(cartId))
        return res.status(400).json({ error: "invalid cartId" });

    if (!addressId || !mongoose.isValidObjectId(addressId))
        return res.status(400).json({ error: "invalid addressId" });

    try {
        const cart = await cartModel.findById(cartId);

        if (!cart) return res.status(400).json({ error: "no cart found with this Id" });

        const address = await addressModel.findById(addressId);

        if (!address) return res.status(400).json({ error: "no address found with this Id" });

        const response = await ordersModel.create({
            ...req.parsedBody,
            totalAmount: cart.totalPrice,
            shippingDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            isActive: true
        });

        return res.status(200).json({ msg: "successfully created order", Id: response._id });
    } catch (err) {
        console.log("error: ", err.message);

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

export const handleCancelOrder = async (req, res) => {
    const orderId = req.params.Id;
    if (!orderId || !mongoose.isValidObjectId(orderId))
        return res.status(400).json({ error: "invalid orderId" });

    try {
        const cancelOrder = await ordersModel.findByIdAndUpdate(
            { orderId }, 
            { $set: { isActive: false } },
            { returnDocument: "after" }
        );

        if (!cancelOrder) return res.status(400).json({ error: "no order available with this Id" });

        return res.status(200).json({ msg: "successfully cancelled the order" });
    } catch (err) {
        console.log("error: ", err.message);

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

export const handleGetAllOrders = async (req, res) => {
    const { customerId } = req.parsedBody;

    if (!customerId) return res.status(400).json({ error: "no customerId provided" });

    try {
        const allOrders = await ordersModel.find({ customerId });

        if (!allOrders) return res.status(400).json({ error: "no order found" });

        return res.status(200).json({ data: allOrders });
    } catch (err) {
        console.log("error: ", err.message);

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

export const handleGetCurrentOrder = async (req, res) => {
    const { customerId } = req.parsedBody;

    if (!customerId) return res.status(400).json({ error: "no customerId provided" });

    try {
        const order = await ordersModel.findOne({ customerId, isActive: true });

        if (!order) return res.status(400).json({ error: "no order found" });

        return res.status(200).json({ order });
    } catch (err) {
        console.log("error: ", err.message);

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};