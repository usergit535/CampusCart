import { useNavigate, useLocation } from 'react-router-dom'
import {
  ShoppingBag,
  Heart,
  ShoppingCart,
  ClipboardList,
  Search,
  Plus
} from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { useAuth } from '../hooks/useAuth'
import SmartSearch from './SmartSearch'
import './Navbar.css'

export default function Navbar({ onSearch, onClear }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { cartCount } = useCart()
  const { wishlistCount } = useWishlist()
  const { isLoggedIn, login, logout, user } = useAuth()

  const isSell = location.pathname === '/sell'
  const showSmartSearch = onSearch && onClear

  const handleToggle = (mode) => {
    if (mode === 'Sell') navigate('/seller/dashboard')
    else navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="container navbar__inner">

        {/* Logo */}
        <div className="navbar__logo" onClick={() => navigate('/')}>
          <div className="navbar__logo-icon">
            <ShoppingCart size={18} color="white" strokeWidth={2.5} />
          </div>
          <span className="navbar__logo-text">
            Campus<span className="navbar__logo-highlight">Cart</span>
          </span>
        </div>

        {/* Search */}
        <div className="navbar__search">
          {showSmartSearch ? (
            <SmartSearch
              onSearch={onSearch}
              onClear={onClear}
              compact={true}
            />
          ) : (
            <>
              <Search size={16} className="navbar__search-icon" />
              <input
                className="navbar__search-input"
                placeholder="Search for books, gadgets, hostel stuff..."
              />
            </>
          )}
        </div>

        {/* Right Side */}
        <div className="navbar__right">

          {/* Buy/Sell Toggle */}
          <div className="navbar__toggle">
            {['Buy', 'Sell'].map(mode => (
              <button
                key={mode}
                onClick={() => handleToggle(mode)}
                className={`navbar__toggle-btn ${
                  (mode === 'Sell') === isSell
                    ? 'navbar__toggle-btn--active'
                    : ''
                } ${
                  (mode === 'Sell') === isSell && isSell
                    ? 'navbar__toggle-btn--sell'
                    : ''
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Icon Buttons */}
          <button
            className="navbar__icon-btn"
            onClick={() => navigate('/')}
            title="Shop"
          >
            <ShoppingBag size={17} />
          </button>

          <button
            className="navbar__icon-btn"
            onClick={() => navigate('/wishlist')}
            title="Wishlist"
          >
            <Heart size={17} />
            {wishlistCount > 0 && (
              <span className="navbar__badge">{wishlistCount}</span>
            )}
          </button>

          <button
            className="navbar__icon-btn"
            onClick={() => navigate('/cart')}
            title="Cart"
          >
            <ShoppingCart size={17} />
            {cartCount > 0 && (
              <span className="navbar__badge">{cartCount}</span>
            )}
          </button>

          <button
            className="navbar__icon-btn"
            onClick={() => navigate('/orders')}
            title="Orders"
          >
            <ClipboardList size={17} />
          </button>

          {/* Post Ad Button — only in Sell mode */}
          {isSell && (
            <button
              className="navbar__post-btn"
              onClick={() => navigate('/sell')}
            >
              <Plus size={15} /> Post Ad
            </button>
          )}

          {/* Login / Profile */}
          {isLoggedIn ? (
            <button
              className="navbar__avatar"
              onClick={() => navigate('/profile')}
              title="Profile"
            >
              {user?.name?.charAt(0) || user?.avatar || 'U'}
            </button>
          ) : (
            <button
              className="navbar__login-btn"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
          )}

        </div>
      </div>
    </nav>
  )
}