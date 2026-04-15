import { useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus } from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useCart } from '../../hooks/useCart'
import './Cart.css'

export default function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    cartTotal,
    clearCart
  } = useCart()
  const navigate = useNavigate()

  const platformFee = cartItems.length > 0 ? 10 : 0
  const total = cartTotal + platformFee

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="cart container">
        <div className="cart__header">
          <h1 className="cart__title">My Cart 🛒</h1>
          <p className="cart__subtitle">{cartItems.length} items</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">🛒</div>
            <h2 className="empty-state__title">Your cart is empty</h2>
            <p className="empty-state__subtitle">
              Add items from the marketplace to get started
            </p>
            <button
              className="btn-primary"
              onClick={() => navigate('/')}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="cart__layout">

            {/* Left — Items */}
            <div className="cart__items">
              {cartItems.map(item => (
                <div key={item.id} className="cart__item">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart__item-image"
                  />
                  <div className="cart__item-info">
                    <h3 className="cart__item-title">{item.title}</h3>
                    <p className="cart__item-location">{item.location}</p>
                    <p className="cart__item-seller">Seller: {item.seller}</p>
                  </div>
                  <div className="cart__item-right">
                    <span className="cart__item-price">₹{item.price}</span>
                    <div className="cart__qty">
                      <button
                        className="cart__qty-btn"
                        onClick={() => decreaseQty(item.id)}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="cart__qty-value">{item.quantity}</span>
                      <button
                        className="cart__qty-btn"
                        onClick={() => increaseQty(item.id)}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button
                      className="cart__remove"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right — Summary */}
            <div className="cart__summary">
              <h2 className="cart__summary-title">Order Summary</h2>
              <div className="cart__summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="cart__summary-row">
                <span>Platform Fee</span>
                <span>₹{platformFee}</span>
              </div>
              <div className="cart__summary-divider" />
              <div className="cart__summary-row cart__summary-row--total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
              {/* Update this button inside your cart__summary div */}
             <button
               className="btn-primary cart__checkout"
               onClick={() => navigate('/checkout')}
              >
              Proceed to Checkout
             </button>
              <button
                className="cart__clear"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>

          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}