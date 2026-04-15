import Razorpay from 'razorpay';
import crypto from 'crypto';
import Boom from 'boom';


// Check if variables are missing before initializing
if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.error("CRITICAL ERROR: Razorpay environment variables are missing!");
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || ''
});

// Create order
const CreateOrder = async (req, res, next) => {
  const { amount, currency = 'INR', receipt } = req.body;

  try {
    if (!amount) {
      throw Boom.badRequest('Amount is required');
    }

    const options = {
      amount: Math.round(amount * 100), // convert to paise and ensure it's an integer
      currency,
      receipt: receipt || `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (e) {
    next(e);
  }
};

// Verify payment
const VerifyPayment = async (req, res, next) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  } = req.body;

  try {
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      throw Boom.badRequest('Missing payment details');
    }

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      throw Boom.unauthorized('Payment verification failed');
    }

    res.json({
      success: true,
      message: 'Payment verified successfully',
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id
    });
  } catch (e) {
    next(e);
  }
};

export default {
  CreateOrder,
  VerifyPayment
};