import { Router } from 'express';
import PaymentController from '../controllers/payment/index.js';

// Import your other route files
import auth from './auth.js';
import product from './product.js';
import order from './order.js';
import chat from './chat.js';
// Note: If payment.js and PaymentController are redundant, 
// choose one. I will use your direct controller imports here.

const router = Router(); // Declare ONLY ONCE

// 1. Payment Routes
router.post('/payment/create-order', PaymentController.CreateOrder);
router.post('/payment/verify', PaymentController.VerifyPayment);

// 2. Module Routes
// This maps /api/auth, /api/product, etc.
router.use('/auth', auth);
router.use('/product', product);
router.use('/order', order);
router.use('/chat', chat);

export default router;