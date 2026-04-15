import express from "express";
import validateBody from "../middlewares/validateBody.middleware";

import {
    handleCreateCart,
    handleUpdateCart
} from "../controllers/cart.controller.js";

import {
    cartSchema,
    updateCartSchema
} from "../zodSchemas/cart.schema";

const router = express.Router();

router.post('/create-cart',
    validateBody(cartSchema),
    handleCreateCart
);

router.post('/update-cart/:Id',
    validateBody(cartSchema),
    handleUpdateCart
);

export default router;