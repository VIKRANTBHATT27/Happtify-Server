import validateBody from "../middlewares/validateBody.middleware.js";
import express from "express";

import {
    handleCreateNewAddress,
    handleGetAddress,
    handleGetAllAddress
} from "../controllers/address.controller.js";

import { addressSchema } from "../zodSchemas/address.schema.js";

const router = express.Router();

router.post('/create',
    validateBody(addressSchema),
    handleCreateNewAddress
);

router.get('/:Id',
    handleGetAddress
);

router.get('/all-address', 
    handleGetAllAddress
);

export default router;