import mongoose from "mongoose";
import addressModel from "../models/address.model";

export const handleCreateNewAddress = async (req, res) => {
    try {
        const response = await addressModel.create(req.parsedBody);

        return res.status(201).json({ msg: "successfully added given address", Id: response._id });

    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};

export const handleGetAddress = async (req, res) => {
    const Id = req.params.Id;

    if (!Id || !mongoose.isValidObjectId(Id))
        return res.status(400).json({ err: "invalid address Id" });

    try {
        const address = await addressModel.findById(Id);

        if (!address) return res.status(400).json({ err: "no address found with this Id" });

        return res.status(200).json({ address });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};

export const handleGetAllAddress = async (req, res) => {
    const {customerId  } = req.body;

    if (!customerId || !mongoose.isValidObjectId(customerId)) return res.status(400).json({ err: "Invalid customer Id" });

    try {
        const allAddress = await addressModel.find({ customerId });

        if (allAddress.length === 0) return res.status(400).json({ err: "no address registered with this customerId" });

        return res.status(200).json({ data: allAddress });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: "INTERNAL SERVER ERROR" });
    }
};