import { useState } from 'react'
import { Heart, MapPin, ShoppingCart, Eye, MessageCircle, Star } from 'lucide-react'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'
import { badgeColors } from '../data/products'
import { useNavigate } from 'react-router-dom'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false)
  const { addToCart, isInCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const navigate = useNavigate()

  const wishlisted = isWishlisted(product.id)
  const inCart = isInCart(product.id)
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  const badge = product.badge ? badgeColors[product.badge] : null

  return (
    <div
      className={`product-card ${hovered ? 'product-card--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
       onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Image Section */}
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
          onError={e => {
            e.target.src = `https://placehold.co/400x300/FFF0EB/FF6B35?text=${encodeURIComponent(product.category)}`
          }}
        />

        {/* Badges */}
        <div className="product-card__badges">
          {badge && (
            <span
              className="product-card__badge"
              style={{ background: badge.bg, color: badge.text }}
            >
              {product.badge}
            </span>
          )}
          <span className="product-card__badge product-card__badge--discount">
            -{discount}%
          </span>
        </div>

        {/* Wishlist Heart Button */}
        <button
          className={`product-card__wishlist ${
            wishlisted ? 'product-card__wishlist--active' : ''
          }`}
          onClick={(e) => {
            e.stopPropagation()
            toggleWishlist(product)
          }}
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            size={14}
            color={wishlisted ? '#EF4444' : '#94A3B8'}
            fill={wishlisted ? '#EF4444' : 'none'}
          />
        </button>

        {/* Hover Overlay */}
        <div className={`product-card__overlay ${
          hovered ? 'product-card__overlay--visible' : ''
        }`}>
          {/* Quick View — toggles wishlist */}
          <button
            className="product-card__overlay-btn product-card__overlay-btn--white"
            onClick={(e) => {
              e.stopPropagation()
              toggleWishlist(product)
            }}
          >
            <Heart
              size={13}
              fill={wishlisted ? '#EF4444' : 'none'}
              color={wishlisted ? '#EF4444' : 'currentColor'}
            />
            {wishlisted ? 'Wishlisted' : 'Wishlist'}
          </button>

          {/* Chat with Seller */}
          <button
            className="product-card__overlay-btn product-card__overlay-btn--orange"
            onClick={(e) => {
              e.stopPropagation()
              navigate(`/chat/${product.sellerId}?product=${product.id}`)
            }}
          >
            <MessageCircle size={13} /> Chat Seller
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="product-card__content">

        {/* Rating + Condition */}
        <div className="product-card__meta">
          <div className="product-card__stars">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                fill={i < Math.floor(product.rating) ? '#FBBF24' : 'none'}
                color={i < Math.floor(product.rating) ? '#FBBF24' : '#E2E8F0'}
              />
            ))}
            <span className="product-card__rating">{product.rating}</span>
          </div>
          <span className="product-card__condition">{product.condition}</span>
        </div>

        {/* Title */}
        <h3 className="product-card__title">{product.title}</h3>

        {/* Price */}
        <div className="product-card__price-row">
          <span className="product-card__price">₹{product.price}</span>
          <span className="product-card__original-price">
            ₹{product.originalPrice}
          </span>
        </div>

        {/* Location + Cart */}
        <div className="product-card__footer">
          <div className="product-card__location">
            <MapPin size={11} color="#94A3B8" />
            <span>{product.location}</span>
          </div>
          <button
            className={`product-card__cart-btn ${
              inCart ? 'product-card__cart-btn--active' : ''
            }`}
            onClick={(e) => {
              e.stopPropagation()
              addToCart(product)
            }}
            title={inCart ? 'Added to cart' : 'Add to cart'}
          >
            <ShoppingCart size={13} />
          </button>
        </div>

      </div>
    </div>
  )
}