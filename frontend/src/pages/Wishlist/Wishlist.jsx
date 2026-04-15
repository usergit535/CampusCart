import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import ProductCard from '../../components/ProductCard'
import { useWishlist } from '../../hooks/useWishlist'
import './Wishlist.css'

export default function Wishlist() {
  const { wishlistItems } = useWishlist()
  const navigate = useNavigate()

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="wishlist container">
        <div className="wishlist__header">
          <h1 className="wishlist__title">My Wishlist ❤️</h1>
          <p className="wishlist__subtitle">
            {wishlistItems.length} saved items
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">🤍</div>
            <h2 className="empty-state__title">Your wishlist is empty</h2>
            <p className="empty-state__subtitle">
              Start exploring and save items you love
            </p>
            <button
              className="btn-primary"
              onClick={() => navigate('/')}
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="wishlist__grid">
            {wishlistItems.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}