import { v2 as cloudinary } from 'cloudinary';
import { configDotenv } from "dotenv";
configDotenv();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const cloudinaryImageUploader = async (req, res, next) => {
    try {
        if (!req.file || !req.body.emailId) return next();

        const uploadResult = await cloudinary.uploader.upload(req.file.path, {
            resource_type: 'image',
            folder: 'Happtify-products-images'
        });

        req.imageUrl = uploadResult.secure_url;
        req.imagePublicId = uploadResult.public_id;

        return next();
    } catch (err) {
        console.log("Cloudinary upload failed: ", err.message);
        return res.status(500).json({ error: "Image upload failed " })
    }
};

export default cloudinaryImageUploader;