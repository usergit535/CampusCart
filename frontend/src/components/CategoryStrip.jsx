import { Tag } from 'lucide-react'
import { categories } from '../data/products'
import './CategoryStrip.css'

export default function CategoryStrip({ activeCategory, setActiveCategory }) {
  return (
    <div className="category-strip">
      <div className="container category-strip__inner">

        {/* All Button */}
        <button
          className={`category-strip__item ${
            activeCategory === null ? 'category-strip__item--active' : ''
          }`}
          onClick={() => setActiveCategory(null)}
        >
          <div
            className="category-strip__icon"
            style={{
              background: activeCategory === null ? '#FF6B35' : '#F1F5F9'
            }}
          >
            <Tag
              size={16}
              color={activeCategory === null ? 'white' : '#94A3B8'}
            />
          </div>
          <span
            className="category-strip__label"
            style={{
              color: activeCategory === null ? '#FF6B35' : '#64748B'
            }}
          >
            All
          </span>
        </button>

        {/* Category Buttons */}
        {categories.map(({ name, icon: Icon, color, bg }) => {
          const isActive = activeCategory === name
          return (
            <button
              key={name}
              className={`category-strip__item ${
                isActive ? 'category-strip__item--active' : ''
              }`}
              style={{
                background: isActive ? bg : 'transparent',
                borderBottom: isActive
                  ? `2px solid ${color}`
                  : '2px solid transparent'
              }}
              onClick={() => setActiveCategory(isActive ? null : name)}
            >
              <div
                className="category-strip__icon"
                style={{
                  background: isActive ? color : '#F1F5F9',
                  boxShadow: isActive ? `0 4px 12px ${color}40` : 'none'
                }}
              >
                <Icon size={17} color={isActive ? 'white' : '#94A3B8'} />
              </div>
              <span
                className="category-strip__label"
                style={{ color: isActive ? color : '#64748B' }}
              >
                {name}
              </span>
            </button>
          )
        })}

      </div>
    </div>
  )
}