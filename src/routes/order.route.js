import express from "express";

import validateBody from "../middlewares/validateBody.middleware";

import { orderSchema } from "../zodSchemas/order.schema";
import { handleCancelOrder, handleCreateOrder, handleGetAllOrders, handleGetCurrentOrder } from "../controllers/order.controller";

const router = express.Router();

router.post('/create',
    validateBody(orderSchema),
    handleCreateOrder
);

router.post('/cancel', 
    handleCancelOrder
);

router.get('/all-orders',
    handleGetAllOrders
);

router.get('/current',
    handleGetCurrentOrder
);

export default router;