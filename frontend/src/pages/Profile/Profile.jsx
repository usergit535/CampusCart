import { useState } from 'react'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import ProductCard from '../../components/ProductCard'
import { useAuth } from '../../hooks/useAuth'
import { products } from '../../data/products'
import { updateProfile } from '../../api/auth.api'
import './Profile.css'

const tabs = ['My Listings', 'Reviews', 'Settings']

export default function Profile() {
  const { user, isLoggedIn, login, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('My Listings')
  const [profileForm, setProfileForm] = useState({})
const [profileLoading, setProfileLoading] = useState(false)
const [profileError, setProfileError] = useState('')
const [profileSuccess, setProfileSuccess] = useState('')

const handleProfileUpdate = async () => {
  setProfileLoading(true)
  setProfileError('')
  setProfileSuccess('')
  try {
    await updateProfile(profileForm)
    setProfileSuccess('Profile updated successfully!')
  } catch (err) {
    setProfileError(
      err?.response?.data?.message || 'Failed to update profile'
    )
  }
  setProfileLoading(false)
}
  const myListings = products.slice(0, 3)

  if (!isLoggedIn) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <div className="empty-state">
          <div className="empty-state__icon">👤</div>
          <h2 className="empty-state__title">You are not logged in</h2>
          <p className="empty-state__subtitle">
            Login to view your profile and listings
          </p>
          <button className="btn-primary" onClick={login}>
            Login Now
          </button>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="profile container">

        {/* Left Sidebar */}
        <aside className="profile__sidebar">
          <div className="profile__avatar">{user.avatar}</div>
          <h2 className="profile__name">{user.name}</h2>
          <p className="profile__university">{user.university}</p>
          <p className="profile__hostel">{user.hostel}</p>
          <p className="profile__joined">Member since {user.joinDate}</p>

          <div className="profile__stats">
            <div className="profile__stat">
              <span className="profile__stat-value">{user.totalListings}</span>
              <span className="profile__stat-label">Listings</span>
            </div>
            <div className="profile__stat">
              <span className="profile__stat-value">{user.totalSales}</span>
              <span className="profile__stat-label">Sales</span>
            </div>
            <div className="profile__stat">
              <span className="profile__stat-value">{user.rating}⭐</span>
              <span className="profile__stat-label">Rating</span>
            </div>
          </div>

          <button 
             className="btn-secondary profile__edit" 
             onClick={() => setActiveTab('Settings')}
>             Edit Profile
          </button>
          <button className="profile__logout" onClick={logout}>
            Logout
          </button>
        </aside>

        {/* Right Content */}
        <div className="profile__content">

          {/* Tabs */}
          <div className="profile__tabs">
            {tabs.map(tab => (
              <button
                key={tab}
                className={`profile__tab ${activeTab === tab ? 'profile__tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'My Listings' && (
            <div className="profile__grid">
              {myListings.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {activeTab === 'Reviews' && (
            <div className="empty-state">
              <div className="empty-state__icon">⭐</div>
              <h2 className="empty-state__title">No reviews yet</h2>
              <p className="empty-state__subtitle">
                Reviews from buyers will appear here
              </p>
            </div>
          )}
      {activeTab === 'Settings' && (
  <div className="profile__settings">
    {[
  { label: 'Full Name', name: 'name', value: user?.name },
  { label: 'Email', name: 'email', value: user?.email, disabled: true },
  { label: 'Phone', name: 'phone', value: user?.phone },
  { label: 'Hostel', name: 'hostel', value: user?.hostel },
  { label: 'University', name: 'university', value: user?.university },
  { label: 'Alternate Email (for password reset)', name: 'alternateEmail', value: user?.alternateEmail },
].map(({ label, name, value, disabled }) => (
  <div key={label} className="profile__settings-field">
    <label className="profile__settings-label">{label}</label>
    <input
      className="profile__settings-input"
      name={name}
      /* CRITICAL: Use 'value' instead of 'defaultValue' 
         so the UI stays in sync with your filtering logic
      */
      value={profileForm[name] !== undefined ? profileForm[name] : (value || '')}
      disabled={disabled}
      inputMode={name === 'phone' ? 'numeric' : 'text'}
      placeholder={`Enter ${label.toLowerCase()}`}
      onChange={(e) => {
  let value = e.target.value;

  // 1. If this is the phone field, apply the "Digits Only" filter
  if (name === 'phone') {
    // Regex: find anything that is NOT a number (0-9) and remove it
    value = value.replace(/[^0-9]/g, '');

    // Stop the user from typing more than 10 digits
    if (value.length > 10) return; 
  }

  // 2. Update the state with the cleaned value
  setProfileForm(prev => ({
    ...prev,
    [name]: value
  }));
}}
        />
      </div>
    ))}
    {profileError && (
      <div className="login__error">⚠️ {profileError}</div>
    )}
    {profileSuccess && (
      <div className="login__success">✅ {profileSuccess}</div>
    )}
    <button
      className="btn-primary"
      onClick={handleProfileUpdate}
      disabled={profileLoading}
    >
      {profileLoading ? 'Saving...' : 'Save Changes'}
    </button>
  </div>
)}
          

        </div>
      </main>

      <Footer />
    </div>
  )
}