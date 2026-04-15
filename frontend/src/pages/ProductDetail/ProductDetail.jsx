import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Heart, ShoppingCart, MessageCircle,
  MapPin, Star, ChevronLeft, Share2,
  Shield, Tag, User
} from 'lucide-react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { useCart } from '../../hooks/useCart'
import { useWishlist } from '../../hooks/useWishlist'
import { useAuth } from '../../hooks/useAuth'
import { products, badgeColors } from '../../data/products'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, isInCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { isLoggedIn } = useAuth()

  const [selectedImage, setSelectedImage] = useState(0)
  const [product, setProduct] = useState(null)
  const [similarProducts, setSimilarProducts] = useState([])

  useEffect(() => {
    // find product from dummy data
    const found = products.find(p => String(p.id) === String(id))
    if (found) {
      setProduct(found)
      // find similar products
      const similar = products
        .filter(p => p.category === found.category && p.id !== found.id)
        .slice(0, 4)
      setSimilarProducts(similar)
    }
    // scroll to top
    window.scrollTo(0, 0)
  }, [id])

  if (!product) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <div className="empty-state">
          <div className="empty-state__icon">😕</div>
          <h2 className="empty-state__title">Product not found</h2>
          <button className="btn-primary" onClick={() => navigate('/')}>
            Go Home
          </button>
        </div>
        <Footer />
      </div>
    )
  }

  const wishlisted = isWishlisted(product.id)
  const inCart = isInCart(product.id)
  const discount = Math.round(
    (1 - product.price / product.originalPrice) * 100
  )
  const badge = product.badge ? badgeColors[product.badge] : null

  // product images — use same image multiple times for demo
  const images = [
    product.image,
    product.image,
    product.image
  ]

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: `Check out ${product.title} for ₹${product.price} on CampusCart!`,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="product-detail container">

        {/* Back Button */}
        <button
          className="product-detail__back"
          onClick={() => navigate(-1)}
        >
          <ChevronLeft size={18} />
          Back
        </button>

        {/* Main Content */}
        <div className="product-detail__layout">

          {/* Left — Images */}
          <div className="product-detail__images">

            {/* Main Image */}
            <div className="product-detail__main-image">
              <img
                src={images[selectedImage]}
                alt={product.title}
              />
              {badge && (
                <span
                  className="product-detail__badge"
                  style={{ background: badge.bg, color: badge.text }}
                >
                  {product.badge}
                </span>
              )}
              <span className="product-detail__discount">
                -{discount}%
              </span>
            </div>

            {/* Thumbnails */}
            <div className="product-detail__thumbnails">
              {images.map((img, index) => (
                <button
                  key={index}
                  className={`product-detail__thumb ${
                    selectedImage === index
                      ? 'product-detail__thumb--active'
                      : ''
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={img} alt={`View ${index + 1}`} />
                </button>
              ))}
            </div>

          </div>

          {/* Right — Details */}
          <div className="product-detail__info">

            {/* Category + Share */}
            <div className="product-detail__top">
              <span className="product-detail__category">
                <Tag size={12} /> {product.category}
              </span>
              <button
                className="product-detail__share"
                onClick={handleShare}
              >
                <Share2 size={16} />
              </button>
            </div>

            {/* Title */}
            <h1 className="product-detail__title">{product.title}</h1>

            {/* Rating */}
            <div className="product-detail__rating">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.floor(product.rating)
                    ? '#FBBF24' : 'none'}
                  color={i < Math.floor(product.rating)
                    ? '#FBBF24' : '#E2E8F0'}
                />
              ))}
              <span className="product-detail__rating-text">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="product-detail__price-section">
              <span className="product-detail__price">
                ₹{product.price}
              </span>
              <span className="product-detail__original-price">
                ₹{product.originalPrice}
              </span>
              <span className="product-detail__savings">
                You save ₹{product.originalPrice - product.price}
              </span>
            </div>

            {/* Condition */}
            <div className="product-detail__condition">
              <Shield size={14} />
              <span>Condition: <strong>{product.condition}</strong></span>
            </div>

            {/* Location */}
            <div className="product-detail__location">
              <MapPin size={14} />
              <span>{product.location}</span>
            </div>

            {/* Description */}
            <div className="product-detail__description">
              <h3>About this item</h3>
              <p>{product.description}</p>
            </div>

            {/* Seller Info */}
            <div className="product-detail__seller">
              <div className="product-detail__seller-avatar">
                {product.seller.charAt(0)}
              </div>
              <div className="product-detail__seller-info">
                <p className="product-detail__seller-name">
                  {product.seller}
                </p>
                <p className="product-detail__seller-label">
                  Verified Student Seller
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="product-detail__actions">
              <button
                className={`product-detail__wishlist-btn ${
                  wishlisted ? 'product-detail__wishlist-btn--active' : ''
                }`}
                onClick={() => toggleWishlist(product)}
              >
                <Heart
                  size={18}
                  fill={wishlisted ? '#EF4444' : 'none'}
                  color={wishlisted ? '#EF4444' : 'currentColor'}
                />
                {wishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>

              <button
                className={`product-detail__cart-btn ${
                  inCart ? 'product-detail__cart-btn--active' : ''
                }`}
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={18} />
                {inCart ? 'Added to Cart' : 'Add to Cart'}
              </button>

              <button
                className="product-detail__chat-btn"
                onClick={() => {
                  if (!isLoggedIn) {
                    navigate('/login')
                    return
                  }
                  navigate(
                    `/chat/${product.sellerId}?product=${product.id}`
                  )
                }}
              >
                <MessageCircle size={18} />
                Chat with Seller
              </button>
            </div>

          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="product-detail__similar">
            <h2 className="product-detail__similar-title">
              ✨ Similar Products
            </h2>
            <div className="product-detail__similar-grid">
              {similarProducts.map(p => (
                <div
                  key={p.id}
                  className="product-detail__similar-card"
                  onClick={() => navigate(`/product/${p.id}`)}
                >
                  <img src={p.image} alt={p.title} />
                  <div className="product-detail__similar-info">
                    <p className="product-detail__similar-name">
                      {p.title}
                    </p>
                    <p className="product-detail__similar-price">
                      ₹{p.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  )
}