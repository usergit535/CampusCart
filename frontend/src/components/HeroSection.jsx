import { Zap, ChevronRight, Plus, Package, TrendingUp, Star } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import './HeroSection.css'

export default function HeroSection() {
  const location = useLocation()
  const navigate = useNavigate()
  const isSell = location.pathname === '/sell'

  return (
    <div className="hero">

      {/* Geometric SVG Background */}
      <svg className="hero__pattern" xmlns="http://www.w3.org/2000/svg">
        {[...Array(8)].map((_, i) => (
          <circle
            key={i}
            cx={`${(i % 4) * 33 + 16}%`}
            cy={`${Math.floor(i / 4) * 60 + 30}%`}
            r={80 + i * 15}
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          />
        ))}
        {[...Array(5)].map((_, i) => (
          <polygon
            key={`h${i}`}
            points={`${i * 280},0 ${i * 280 + 140},240 ${i * 280 + 280},0`}
            fill="none"
            stroke="white"
            strokeWidth="1"
            opacity="0.5"
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <rect
            key={`r${i}`}
            x={i * 120 - 20}
            y={-30}
            width={60}
            height={60}
            transform={`rotate(45 ${i * 120 + 10} 0)`}
            fill="none"
            stroke="white"
            strokeWidth="0.8"
          />
        ))}
      </svg>

      <div className="container hero__inner">

        {/* Left Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <Zap size={13} fill="white" color="white" />
            <span>100% Student-to-Student</span>
          </div>

          <h1 className="hero__title">
            Your Campus,<br />
            Your <span className="hero__title-highlight">Cart.</span>
          </h1>

          <p className="hero__subtitle">
            Everything a student needs, from semester prep
            to hostel living — all in one place.
          </p>

          <div className="hero__actions">
            <a href="#feed">
              <button className="btn-primary">
                Start Shopping <ChevronRight size={16} />
              </button>
            </a>
            {isSell && (
              <button
                className="btn-outline"
                onClick={() => navigate('/sell')}
              >
                <Plus size={16} /> List an Item
              </button>
            )}
          </div>
        </div>

        {/* Right Stats */}
        <div className="hero__stats">
          {[
            { icon: Package,   label: 'Active Listings', value: '2,400+' },
            { icon: TrendingUp, label: 'Happy Traders',  value: '8,200+' },
            { icon: Star,      label: 'Avg. Savings',    value: '₹1,200' }
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="hero__stat-card">
              <div className="hero__stat-icon">
                <Icon size={16} color="white" />
              </div>
              <div>
                <div className="hero__stat-value">{value}</div>
                <div className="hero__stat-label">{label}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}