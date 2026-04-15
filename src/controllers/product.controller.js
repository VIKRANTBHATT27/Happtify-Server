import productModel from "../models/product.model";

export const handleAddProduct = async (req, res) => {
    try {
        const alreadyExists = await productModel.findOne({ productId: req.parsedBody.productId });

        if (alreadyExists) return res.status(409).json({ err: "already exist in Db with this productId" });


        const response = await productModel.create(req.parsedBody);

        return res.status(201).json({ msg: "successfully created", Id: response.productId });

    } catch (err) {
        console.log("error: ", err.message);

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

export const handleGetProduct = async (req, res) => {
    if (!req.params.Id) return res.status(400).json({ error: "productId is not provided" });

    try {
        const product = await productModel.findOne({ productId: req.params.Id });

        if (!product) return res.status(400).json({ err: "no product found" });

        return res.status(200).json({ product });
    } catch (err) {
        console.log("error: ", err.message);

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

export const handleGetAllActiveProduct = async (req, res) => {
    try {
        const allProducts = await productModel.find({ isActive: true });

        return res.status(200).json({ data: allProducts });
    } catch (err) {
        console.log("error: ", err.message);

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};