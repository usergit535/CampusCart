import { useState } from 'react'
import Navbar from '../../components/Navbar'
import CategoryStrip from '../../components/CategoryStrip'
import HeroSection from '../../components/HeroSection'
import ProductCard from '../../components/ProductCard'
import PostAdModal from '../../components/PostAdModal'
import Footer from '../../components/Footer'
import { products } from '../../data/products'
import { useLocation } from 'react-router-dom'
import './Home.css'

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [searchFilter, setSearchFilter] = useState(null)
  const location = useLocation()
  const isSell = location.pathname === '/sell'

  const handleSearch = (analysis) => {
    setSearchFilter(analysis)
    if (analysis.detected_category) {
      setActiveCategory(analysis.detected_category)
    }
  }

  const handleClear = () => {
    setSearchFilter(null)
    setActiveCategory(null)
  }

  const filtered = products.filter(p => {
    if (activeCategory && p.category !== activeCategory) return false

    if (searchFilter) {
      const {
        detected_category,
        smart_keywords,
        max_price,
        price_preference
      } = searchFilter

      if (detected_category && p.category !== detected_category) {
        return false
      }

      if (max_price && p.price > max_price) return false

      if (price_preference === 'low' && p.price > 600) return false

      if (smart_keywords?.length > 0) {
        const productText = (
          p.title + ' ' +
          p.category + ' ' +
          (p.description || '')
        ).toLowerCase()

        const hasKeyword = smart_keywords.some(kw =>
          productText.includes(kw.toLowerCase())
        )

        const directMatch = p.title
          .toLowerCase()
          .includes(smart_keywords[0]?.toLowerCase() || '')

        if (!hasKeyword && !directMatch) return false
      }
    }

    return true
  })

  return (
    <div className="page-wrapper">

      {/* Navbar gets search handlers — SmartSearch appears in navbar */}
      <Navbar
        onSearch={handleSearch}
        onClear={handleClear}
      />

      <CategoryStrip
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />

      <HeroSection />

      {/* Feed — NO SmartSearch component here */}
      <main className="home__feed container" id="feed">
        <div className="home__feed-header">
          <div>
            <h2 className="home__feed-title">
              {searchFilter ? '🔍 Search Results' : '🔥 Fresh on Campus'}
            </h2>
            <p className="home__feed-subtitle">
              {filtered.length} listings{' '}
              {activeCategory
                ? `in ${activeCategory}`
                : 'across all categories'}
            </p>
          </div>
          {isSell && (
            <button
              className="btn-primary"
              onClick={() => setShowModal(true)}
            >
              + Post Your Item
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">🔍</div>
            <h2 className="empty-state__title">No results found</h2>
            <p className="empty-state__subtitle">
              Try different keywords or browse all categories
            </p>
            <button className="btn-primary" onClick={handleClear}>
              Clear Search
            </button>
          </div>
        ) : (
          <div className="home__grid">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
      {showModal && <PostAdModal onClose={() => setShowModal(false)} />}
    </div>
  )
}