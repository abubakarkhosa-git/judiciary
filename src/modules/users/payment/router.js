import express from 'express';
import controller from './controller.js';

const router = express.Router();

router
    .post('/paymentMethods', controller.createPaymentsMethod)
    .get('/paymentMethods/:id', controller.getPaymentsMethod)
    .post('/paymentHistories', controller.createPaymentsHistory)
    .get('/paymentHistories/:id', controller.getPaymentsHistory);

export default router;

















