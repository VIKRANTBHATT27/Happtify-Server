import customerModel from "../models/customer.model";
import bcrypt from "bcrypt"

const checkPassword = async (emailId, passwordHash) => {
    const customer = await customerModel.findOne({ emailId });
    if (!customer) throw new Error("Customer not found");

    const isPassMatched = await bcrypt.compare(passwordHash, customer.password);
    if (!isPassMatched) throw new Error("Password not matched");

    return {
        Id: customer.customerId,
        customerName: customer.customerName,
        emailId: customer.emailId,
        addressId: customer.addressId,
        pfpUrl: customer.pfpUrl
    };
};

export const handleCreateCustomer = async (req, res) => {
    try {
        const existingCustomer = await userModel.findOne({ emailId: req.parsedBody?.emailId });
        if (existingCustomer) return res.status(409).json({ msg: "Customer is already registered" });

        const hashedPassword = await bcrypt.hash(parsedData.password, 13);
        const response = await customerModel.create({
            ...req.parsedBody,
            passwordHash: hashedPassword
        });

        return res.status(201).json({ msg: "successfully created a customer", id: response._id });
    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
};

export const handleLoginCustomer = async (req, res) => {
    try {
        const { emailId, passwordHash } = req.parsedBody;

        const response = await checkPassword(emailId, passwordHash);

        return res.status(200).json(response);
    } catch (err) {
        console.log("error: ", err.message);

        if (err.message === 'User not found' || err.message === 'Password not matched')
            return res.status(400).json({ error: err.message });

        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
}

export const handleGetCustomer = async (req, res) => {
    try {
        const customer = await userModel.findOne({ customerId: req.params.Id });

        if (!customer) return res.status(400).json({ msg: "no customer found with this Id" });

        return res.status(200).json({
            name: customer.customerName,
            emailId: customer.emailId,
            addressId: customer.addressId,
            pfpUrl: customer.pfpUrl
        });

    } catch (err) {
        console.log("error: ", err.message);
        return res.status(500).json({ err: 'INTERNAL SERVER ERROR' });
    }
}