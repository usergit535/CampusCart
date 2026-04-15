import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import { createOrder, verifyPayment } from '../../api/payment.api'
import './Checkout.css'

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const platformFee = 10
  const total = cartTotal + platformFee

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const handlePayment = async () => {
    setLoading(true)

    // load razorpay script
    const loaded = await loadRazorpay()
    if (!loaded) {
      alert('Failed to load payment gateway. Check your internet connection.')
      setLoading(false)
      return
    }

    try {
      // create order on backend
      const { data: order } = await createOrder({
        amount: total,
        currency: 'INR',
        receipt: `receipt_${Date.now()}`
      })

      // razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'CampusCart',
        description: 'Student Marketplace Payment',
        order_id: order.id,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phone || ''
        },
        theme: {
          color: '#FF6B35'
        },
        handler: async (response) => {
          try {
            // verify payment
            const { data } = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })

            if (data.success) {
              clearCart()
              setSuccess(true)
              setTimeout(() => navigate('/orders'), 3000)
            }
          } catch (err) {
            alert('Payment verification failed. Contact support.')
          }
        },
        modal: {
          ondismiss: () => {
            setLoading(false)
          }
        }
      }

      const razorpayInstance = new window.Razorpay(options)
      razorpayInstance.open()
    } catch (err) {
      alert('Failed to create order. Please try again.')
    }

    setLoading(false)
  }

  if (success) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <div className="checkout__success">
          <div className="checkout__success-icon">🎉</div>
          <h2 className="checkout__success-title">Payment Successful!</h2>
          <p className="checkout__success-text">
            Your order has been placed successfully.
            Redirecting to orders...
          </p>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="checkout container">
        <h1 className="checkout__title">Checkout 💳</h1>

        <div className="checkout__layout">

          {/* Left — Order Items */}
          <div className="checkout__items">
            <h2 className="checkout__section-title">Order Items</h2>
            {cartItems.map(item => (
              <div key={item.id} className="checkout__item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="checkout__item-image"
                />
                <div className="checkout__item-info">
                  <h3 className="checkout__item-title">{item.title}</h3>
                  <p className="checkout__item-seller">
                    Seller: {item.seller}
                  </p>
                  <p className="checkout__item-location">
                    📍 {item.location}
                  </p>
                </div>
                <div className="checkout__item-price">
                  ₹{item.price} × {item.quantity}
                </div>
              </div>
            ))}
          </div>

          {/* Right — Summary */}
          <div className="checkout__summary">
            <h2 className="checkout__section-title">Payment Summary</h2>

            <div className="checkout__summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>
            <div className="checkout__summary-row">
              <span>Platform Fee</span>
              <span>₹{platformFee}</span>
            </div>
            <div className="checkout__summary-divider" />
            <div className="checkout__summary-row checkout__summary-row--total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            {/* Delivery Info */}
            <div className="checkout__delivery">
              <h3 className="checkout__delivery-title">
                Delivery Details
              </h3>
              <p className="checkout__delivery-text">
                📍 {user?.hostel || 'Update your hostel in profile'}
              </p>
              <p className="checkout__delivery-text">
                📞 {user?.phone || 'Update your phone in profile'}
              </p>
            </div>

            <button
              className="checkout__pay-btn"
              onClick={handlePayment}
              disabled={loading || cartItems.length === 0}
            >
              {loading ? 'Processing...' : `Pay ₹${total}`}
            </button>

            <p className="checkout__secure">
              🔒 Secured by Razorpay
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}