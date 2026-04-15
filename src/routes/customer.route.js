import express from "express"
import validateBody from "../middlewares/validateBody.middleware.js";

import {
    handleCreateCustomer,
    handleLoginCustomer,
    handleGetCustomer
} from "../controllers/customer.controller.js";

import {
    createCustomer,
    loginCustomer
} from "../zodSchemas/customer.schema.js";

const router = express.Router();

router.post('/create-new',
    validateBody(createCustomer),
    handleCreateCustomer
);

router.get('/login', 
    validateBody(loginCustomer),
    handleLoginCustomer
);

router.get('/:Id',
    handleGetCustomer
);

export default router;