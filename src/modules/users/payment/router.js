import express from 'express';
import {
    createPaymentHistory,
    createPaymentMethod,
    getPaymentHistory,
    getPaymentMethod
} from '../controller/paymentController.js';

const router = express.Router();

router
    .post('/paymentMethods', createPaymentMethod)
    .get('/paymentMethods/:id', getPaymentMethod)
    .post('/paymentHistories', createPaymentHistory)
    .get('/paymentHistories/:id', getPaymentHistory);

export default router;

















