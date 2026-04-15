import express from 'express';
import { createOrder, verifyPayment } from '../controllers/payment.controller.js';

const router = express.Router();

// These URLs will be: /api/payment/create-order and /api/payment/verify
router.post('/create-order', createOrder);
router.post('/verify', verifyPayment);

export default router;