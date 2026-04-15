import express from 'express'
const router = express.Router()

import Payment from '../controllers/payment/index.js'
import Lock from '../controllers/payment/lock.js'
import { verifyAccessToken } from '../helpers/jwt.js'

router.post('/create-order', verifyAccessToken, Payment.CreateOrder)
router.post('/verify', verifyAccessToken, Payment.VerifyPayment)

// Lock routes
router.post('/lock', verifyAccessToken, Lock.LockProduct)
router.post('/unlock', verifyAccessToken, Lock.UnlockProduct)
router.get('/lock/:product_id', verifyAccessToken, Lock.CheckLock)

export default router