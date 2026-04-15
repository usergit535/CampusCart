import Razorpay from 'razorpay';
import crypto from 'crypto';
import Boom from 'boom';

// This looks at your .env file for the keys
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export const createOrder = async (req, res, next) => {
  try {
    const { amount } = req.body; 
    
    if (!amount) throw Boom.badRequest("Amount is required");

    const options = {
      amount: Number(amount) * 100, // The "Smallest Unit" (Paise)
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order); // Sends the Order ID back to React
  } catch (err) {
    next(err);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Create the signature hash to verify authenticity
    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      // ✅ PAYMENT LOGIC HERE:
      // This is where you would mark the book as "Sold" in MongoDB
      res.json({ message: "Payment verified successfully", success: true });
    } else {
      throw Boom.badRequest("Invalid payment signature (possible fraud)");
    }
  } catch (err) {
    next(err);
  }
};