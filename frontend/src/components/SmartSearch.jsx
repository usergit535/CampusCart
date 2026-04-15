import { useState } from 'react'
import { Search, Sparkles, X } from 'lucide-react'
import { smartSearch } from '../api/ml.api'
import './SmartSearch.css'

export default function SmartSearch({ onSearch, onClear, compact = false }) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [analysis, setAnalysis] = useState(null)

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    try {
      const { data } = await smartSearch(query)
      setAnalysis(data)
      onSearch(data)
    } catch (err) {
      console.log('Smart search error:', err)
      onSearch({ smart_keywords: [query], detected_category: null })
    }
    setLoading(false)
  }

  const handleClear = () => {
    setQuery('')
    setAnalysis(null)
    onClear()
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div className={`smart-search ${compact ? 'smart-search--compact' : ''}`}>

      {/* Search Bar */}
      <div className="smart-search__bar">
        <Search size={18} className="smart-search__icon" />
        <input
          className="smart-search__input"
          placeholder="Try: cheap books for engineering..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        {query && (
          <button className="smart-search__clear" onClick={handleClear}>
            <X size={16} />
          </button>
        )}
        <button
          className="smart-search__btn"
          onClick={handleSearch}
          disabled={loading || !query.trim()}
        >
          {loading ? (
            <span className="smart-search__loading" />
          ) : (
            <>
              <Sparkles size={14} />
              AI Search
            </>
          )}
        </button>
      </div>

      {/* Analysis Tags */}
      {analysis && (
        <div className="smart-search__analysis">
          <span className="smart-search__analysis-label">
            {analysis.powered_by === 'openai'
              ? '🤖 GPT understood:'
              : '🧠 AI understood:'}
          </span>
          <div className="smart-search__tags">
            {analysis.detected_category && (
              <span className="smart-search__tag smart-search__tag--category">
                📂 {analysis.detected_category}
              </span>
            )}
            {analysis.price_preference && (
              <span className="smart-search__tag smart-search__tag--price">
                💰 {analysis.price_preference === 'low'
                  ? 'Budget friendly'
                  : 'Premium'}
              </span>
            )}
            {analysis.condition_preference && (
              <span className="smart-search__tag smart-search__tag--condition">
                ⭐ {analysis.condition_preference}
              </span>
            )}
            {analysis.max_price && (
              <span className="smart-search__tag smart-search__tag--price">
                💵 Under ₹{analysis.max_price}
              </span>
            )}
            {analysis.smart_keywords?.map(kw => (
              <span key={kw} className="smart-search__tag">
                🔍 {kw}
              </span>
            ))}
            {analysis.powered_by && (
              <span className={`smart-search__tag ${
                analysis.powered_by === 'openai'
                  ? 'smart-search__tag--ai'
                  : 'smart-search__tag--local'
              }`}>
                {analysis.powered_by === 'openai'
                  ? '⚡ GPT-3.5'
                  : '💻 Local AI'}
              </span>
            )}
          </div>
        </div>
      )}

    </div>
  )
}