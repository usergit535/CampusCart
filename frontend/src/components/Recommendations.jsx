import { useEffect, useState } from 'react'
import { getRecommendations } from '../api/ml.api'
import ProductCard from './ProductCard'
import { products as allProducts } from '../data/products'
import './Recommendations.css'

export default function Recommendations({ product }) {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!product) return
    fetchRecommendations()
  }, [product])

  const fetchRecommendations = async () => {
    setLoading(true)
    try {
      const { data } = await getRecommendations({
        product_id: product.id,
        category: product.category,
        title: product.title
      })

      // match ML recommendations with actual products
      if (data.recommendations?.length > 0) {
        const matched = allProducts
          .filter(p =>
            p.id !== product.id &&
            p.category === product.category
          )
          .slice(0, 4)
        setRecommendations(matched)
      }
    } catch (err) {
      // fallback — show same category products
      const fallback = allProducts
        .filter(p =>
          p.id !== product.id &&
          p.category === product.category
        )
        .slice(0, 4)
      setRecommendations(fallback)
    }
    setLoading(false)
  }

  if (recommendations.length === 0) return null

  return (
    <div className="recommendations">
      <div className="recommendations__header">
        <h2 className="recommendations__title">
          ✨ You Might Also Like
        </h2>
        <p className="recommendations__subtitle">
          Based on similar listings in {product?.category}
        </p>
      </div>

      {loading ? (
        <div className="loading-spinner" />
      ) : (
        <div className="recommendations__grid">
          {recommendations.map(rec => (
            <ProductCard key={rec.id} product={rec} />
          ))}
        </div>
      )}
    </div>
  )
}