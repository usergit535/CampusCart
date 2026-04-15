import { useState } from 'react'
import { Upload, X, Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { categories } from '../../data/products'
import { predictPrice } from '../../api/ml.api'
import { createProduct } from '../../api/products.api'
import { useAuth } from '../../hooks/useAuth'
import './Sell.css'

const conditions = ['Brand New', 'Like New', 'Good', 'Fair']

export default function Sell() {
  const navigate = useNavigate()
  const { isLoggedIn } = useAuth()

  const [form, setForm] = useState({
    title: '',
    category: '',
    price: '',
    originalPrice: '',
    condition: '',
    description: '',
    location: ''
  })

  const [images, setImages] = useState([])
  const [imagePreviews, setImagePreviews] = useState([])
  const [priceSuggestion, setPriceSuggestion] = useState(null)
  const [predicting, setPredicting] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // handle image selection
  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files)
    if (files.length + images.length > 5) {
      alert('Maximum 5 images allowed')
      return
    }

    setImages(prev => [...prev, ...files])

    // create previews
    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreviews(prev => [...prev, e.target.result])
      }
      reader.readAsDataURL(file)
    })
  }

  // remove image
  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index))
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  // AI price prediction
  const handlePredictPrice = async () => {
    if (!form.category || !form.condition || !form.originalPrice) {
      alert('Please select category, condition and enter original price first!')
      return
    }

    setPredicting(true)
    setPriceSuggestion(null)
    try {
      const { data } = await predictPrice({
        category: form.category,
        condition: form.condition,
        original_price: parseFloat(form.originalPrice)
      })
      setPriceSuggestion(data)
    } catch (err) {
      console.log('Prediction failed:', err)
    }
    setPredicting(false)
  }

  // submit listing
  const handleSubmit = async () => {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }

    if (!form.title || !form.category || !form.price ||
        !form.condition || !form.location) {
      setError('Please fill in all required fields')
      return
    }

    if (images.length === 0) {
      setError('Please upload at least one photo')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      // create FormData for file upload
      const formData = new FormData()
      formData.append('title', form.title)
      formData.append('description', form.description)
      formData.append('price', form.price)
      formData.append('originalPrice', form.originalPrice)
      formData.append('category', form.category)
      formData.append('condition', form.condition)
      formData.append('location', form.location)

      // append images
      images.forEach(image => {
        formData.append('images', image)
      })

      await createProduct(formData)
      alert('Listing published successfully! 🎉')
      navigate('/seller/dashboard')
    } catch (err) {
      setError(
        err?.response?.data?.message || 'Failed to publish listing'
      )
    }

    setSubmitting(false)
  }

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="sell container">
        <div className="sell__header">
          <h1 className="sell__title">Post a New Listing 🚀</h1>
          <p className="sell__subtitle">
            Fill in the details below to list your item
          </p>
        </div>

        <div className="sell__form">

          {/* Title */}
          <div className="sell__field">
            <label className="sell__label">Item Title *</label>
            <input
              className="sell__input"
              name="title"
              placeholder="e.g. Engineering Mathematics Vol. I"
              value={form.title}
              onChange={handleChange}
            />
          </div>

          {/* Category */}
          <div className="sell__field">
            <label className="sell__label">Category *</label>
            <select
              className="sell__input sell__select"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select a category</option>
              {categories.map(c => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* Price Row */}
          <div className="sell__row">
            <div className="sell__field">
              <label className="sell__label">Selling Price (₹) *</label>
              <input
                className="sell__input"
                name="price"
                type="number"
                placeholder="e.g. 349"
                value={form.price}
                onChange={handleChange}
              />
            </div>
            <div className="sell__field">
              <label className="sell__label">Original Price (₹)</label>
              <input
                className="sell__input"
                name="originalPrice"
                type="number"
                placeholder="e.g. 750"
                value={form.originalPrice}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Condition */}
          <div className="sell__field">
            <label className="sell__label">Condition *</label>
            <div className="sell__conditions">
              {conditions.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`sell__condition-btn ${
                    form.condition === c
                      ? 'sell__condition-btn--active'
                      : ''
                  }`}
                  onClick={() => setForm(prev => ({
                    ...prev, condition: c
                  }))}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* AI Price Prediction */}
          <div className="sell__prediction">
            <button
              type="button"
              className="sell__predict-btn"
              onClick={handlePredictPrice}
              disabled={predicting}
            >
              {predicting
                ? '🤔 Analyzing market...'
                : '✨ Suggest Price with AI'}
            </button>

            {priceSuggestion && (
              <div className="sell__suggestion">
                <p className="sell__suggestion-title">
                  🎯 AI Price Suggestion
                </p>
                <p className="sell__suggestion-range">
                  ₹{priceSuggestion.min_price} — ₹{priceSuggestion.max_price}
                </p>
                <p className="sell__suggestion-text">
                  {priceSuggestion.message}
                </p>
                <button
                  type="button"
                  className="sell__suggestion-apply"
                  onClick={() => setForm(prev => ({
                    ...prev,
                    price: String(priceSuggestion.suggested_price)
                  }))}
                >
                  Apply ₹{priceSuggestion.suggested_price}
                </button>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="sell__field">
            <label className="sell__label">Description</label>
            <textarea
              className="sell__input sell__textarea"
              name="description"
              placeholder="Describe your item — condition, usage, what's included..."
              value={form.description}
              onChange={handleChange}
            />
          </div>

          {/* Image Upload */}
          <div className="sell__field">
            <label className="sell__label">
              Photos * (max 5)
            </label>

            {/* Image Previews */}
            {imagePreviews.length > 0 && (
              <div className="sell__previews">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="sell__preview">
                    <img src={preview} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="sell__preview-remove"
                      onClick={() => removeImage(index)}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
                {imagePreviews.length < 5 && (
                  <label className="sell__preview-add">
                    <Plus size={24} color="#94A3B8" />
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageSelect}
                      style={{ display: 'none' }}
                    />
                  </label>
                )}
              </div>
            )}

            {/* Upload Area */}
            {imagePreviews.length === 0 && (
              <label className="sell__upload">
                <Upload size={24} color="#94A3B8" />
                <p className="sell__upload-text">
                  Click to upload photos
                </p>
                <p className="sell__upload-hint">
                  PNG, JPG up to 5MB each (max 5 photos)
                </p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageSelect}
                  style={{ display: 'none' }}
                />
              </label>
            )}
          </div>

          {/* Location */}
          <div className="sell__field">
            <label className="sell__label">Hostel / Location *</label>
            <input
              className="sell__input"
              name="location"
              placeholder="e.g. Hostel Block B"
              value={form.location}
              onChange={handleChange}
            />
          </div>

          {/* Error */}
          {error && (
            <div className="login__error">⚠️ {error}</div>
          )}

          {/* Submit */}
          <button
            className="btn-primary sell__submit"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? 'Publishing...' : '🚀 Publish Listing'}
          </button>

        </div>
      </main>

      <Footer />
    </div>
  )
}