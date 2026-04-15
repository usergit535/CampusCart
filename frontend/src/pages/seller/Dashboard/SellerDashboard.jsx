import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Plus, Eye, Edit, Trash2,
  CheckCircle, Package, TrendingUp, Star
} from 'lucide-react'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import { useAuth } from '../../../hooks/useAuth'
import {
  getMyListings,
  deleteProduct,
  markAsSold
} from '../../../api/products.api'
import './SellerDashboard.css'

const statusColors = {
  active: { bg: '#D1FAE5', text: '#065F46', label: 'Active' },
  sold: { bg: '#DBEAFE', text: '#1E40AF', label: 'Sold' },
  inactive: { bg: '#F1F5F9', text: '#64748B', label: 'Inactive' }
}

export default function SellerDashboard() {
  const { user, isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }
    fetchListings()
  }, [isLoggedIn])

  const fetchListings = async () => {
    setLoading(true)
    try {
      const { data } = await getMyListings()
      setListings(data)
    } catch (err) {
      console.log('Failed to fetch listings:', err)
    }
    setLoading(false)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return
    try {
      await deleteProduct(id)
      setListings(prev => prev.filter(p => p._id !== id))
    } catch (err) {
      alert('Failed to delete listing')
    }
  }

  const handleMarkAsSold = async (id) => {
    try {
      await markAsSold(id)
      setListings(prev => prev.map(p =>
        p._id === id ? { ...p, status: 'sold' } : p
      ))
    } catch (err) {
      alert('Failed to mark as sold')
    }
  }

  const filtered = activeTab === 'all'
    ? listings
    : listings.filter(p => p.status === activeTab)

  const stats = {
    total: listings.length,
    active: listings.filter(p => p.status === 'active').length,
    sold: listings.filter(p => p.status === 'sold').length,
    views: listings.reduce((sum, p) => sum + (p.views || 0), 0)
  }

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="seller-dashboard container">

        {/* Header */}
        <div className="seller-dashboard__header">
          <div>
            <h1 className="seller-dashboard__title">
              Seller Dashboard 📦
            </h1>
            <p className="seller-dashboard__subtitle">
              Manage your listings, track views and sales
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => navigate('/sell')}
          >
            <Plus size={16} /> New Listing
          </button>
        </div>

        {/* Stats */}
        <div className="seller-dashboard__stats">
          {[
            {
              icon: Package,
              label: 'Total Listings',
              value: stats.total,
              color: '#3B82F6'
            },
            {
              icon: TrendingUp,
              label: 'Active',
              value: stats.active,
              color: '#10B981'
            },
            {
              icon: CheckCircle,
              label: 'Sold',
              value: stats.sold,
              color: '#FF6B35'
            },
            {
              icon: Eye,
              label: 'Total Views',
              value: stats.views,
              color: '#8B5CF6'
            }
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="seller-dashboard__stat">
              <div
                className="seller-dashboard__stat-icon"
                style={{ background: `${color}20` }}
              >
                <Icon size={20} color={color} />
              </div>
              <div>
                <p className="seller-dashboard__stat-value">{value}</p>
                <p className="seller-dashboard__stat-label">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="seller-dashboard__tabs">
          {['all', 'active', 'sold', 'inactive'].map(tab => (
            <button
              key={tab}
              className={`seller-dashboard__tab ${
                activeTab === tab
                  ? 'seller-dashboard__tab--active'
                  : ''
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              <span className="seller-dashboard__tab-count">
                {tab === 'all'
                  ? listings.length
                  : listings.filter(p => p.status === tab).length}
              </span>
            </button>
          ))}
        </div>

        {/* Listings */}
        {loading ? (
          <div className="loading-spinner" />
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">📦</div>
            <h2 className="empty-state__title">No listings yet</h2>
            <p className="empty-state__subtitle">
              Start selling by posting your first item
            </p>
            <button
              className="btn-primary"
              onClick={() => navigate('/sell')}
            >
              <Plus size={16} /> Post Your First Item
            </button>
          </div>
        ) : (
          <div className="seller-dashboard__listings">
            {filtered.map(product => {
              const status = statusColors[product.status] || statusColors.active
              return (
                <div
                  key={product._id}
                  className="seller-dashboard__listing"
                >
                  {/* Image */}
                  <img
                    src={product.images?.[0]?.url ||
                      'https://placehold.co/80x80/FFF0EB/FF6B35?text=No+Image'}
                    alt={product.title}
                    className="seller-dashboard__listing-image"
                  />

                  {/* Info */}
                  <div className="seller-dashboard__listing-info">
                    <h3 className="seller-dashboard__listing-title">
                      {product.title}
                    </h3>
                    <p className="seller-dashboard__listing-meta">
                      {product.category} • {product.condition}
                    </p>
                    <div className="seller-dashboard__listing-stats">
                      <span>
                        <Eye size={12} /> {product.views || 0} views
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="seller-dashboard__listing-price">
                    ₹{product.price}
                  </div>

                  {/* Status */}
                  <span
                    className="seller-dashboard__listing-status"
                    style={{
                      background: status.bg,
                      color: status.text
                    }}
                  >
                    {status.label}
                  </span>

                  {/* Actions */}
                  <div className="seller-dashboard__listing-actions">
                    <button
                      className="seller-dashboard__action-btn"
                      onClick={() => navigate(
                        `/seller/edit/${product._id}`
                      )}
                      title="Edit"
                    >
                      <Edit size={15} />
                    </button>
                    {product.status === 'active' && (
                      <button
                        className="seller-dashboard__action-btn seller-dashboard__action-btn--success"
                        onClick={() => handleMarkAsSold(product._id)}
                        title="Mark as Sold"
                      >
                        <CheckCircle size={15} />
                      </button>
                    )}
                    <button
                      className="seller-dashboard__action-btn seller-dashboard__action-btn--danger"
                      onClick={() => handleDelete(product._id)}
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}