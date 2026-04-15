import express from "express";
import validateBody from "../middlewares/validateBody.middleware";

import { productSchema } from "../zodSchemas/product.schema";
import { 
    handleAddProduct,
    handleGetAllActiveProduct,
    handleGetProduct
} from "../controllers/product.controller";

const router = express.Router();

router.post('/add',
    validateBody(productSchema),
    handleAddProduct
);

router.get('/:Id',
    handleGetProduct
);

router.get('/get-active-products', 
    handleGetAllActiveProduct
);

export default router;