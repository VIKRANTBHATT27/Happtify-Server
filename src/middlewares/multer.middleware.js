import multer from "multer";

const customStorageImage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.resolve("./public/uploaded-images"))
    },
    filename: (req, file, cb) => {
        cb(null, "file-" + Date.now() + file.originalname);
    }
});

const uploadImg = multer({ storage: customStorageImage });
export default uploadImg;