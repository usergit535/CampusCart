import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { forgotPassword } from '../../api/auth.api'
import './Login.css'

export default function Login() {
  const [mode, setMode] = useState('login') // 'login' | 'signup' | 'forgot'
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    alternateEmail: '',
    newPassword: ''
  })
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const { login, register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrorMsg('')
    setSuccessMsg('')
  }

  const handleSubmit = async () => {
    setLoading(true)
    setErrorMsg('')
    setSuccessMsg('')

    // ── Login ──
    if (mode === 'login') {
      if (!form.email || !form.password) {
        setErrorMsg('Please fill in all fields')
        setLoading(false)
        return
      }
      const result = await login(form.email, form.password)
      if (result.success) {
        navigate('/')
      } else {
        setErrorMsg(result.message)
      }
    }

    // ── Signup ──
    else if (mode === 'signup') {
      if (!form.name || !form.email || !form.password) {
        setErrorMsg('Please fill in all fields')
        setLoading(false)
        return
      }
      const result = await register(form.name, form.email, form.password)
      if (result.success) {
        navigate('/')
      } else {
        setErrorMsg(result.message)
      }
    }

    // ── Forgot Password ──
    else if (mode === 'forgot') {
      if (!form.alternateEmail || !form.newPassword) {
        setErrorMsg('Please fill in all fields')
        setLoading(false)
        return
      }
      try {
        await forgotPassword({
          alternateEmail: form.alternateEmail,
          newPassword: form.newPassword
        })
        setSuccessMsg('Password updated! You can now login.')
        setMode('login')
      } catch (err) {
        setErrorMsg(
          err?.response?.data?.message || 'Something went wrong'
        )
      }
    }

    setLoading(false)
  }

  return (
    <div className="login__page">

      {/* Left Side */}
      <div className="login__left">
        <div className="login__brand">
          <div className="login__brand-icon">🛒</div>
          <h1 className="login__brand-name">
            Campus<span>Cart</span>
          </h1>
          <p className="login__brand-tagline">
            Your Campus, Your Cart.
          </p>
        </div>
        <div className="login__features">
          {[
            { icon: '📚', text: 'Buy & sell textbooks easily' },
            { icon: '💰', text: 'Save money every semester' },
            { icon: '🏠', text: 'Find hostel essentials' },
            { icon: '🤝', text: '100% student to student' },
          ].map(({ icon, text }) => (
            <div key={text} className="login__feature">
              <span className="login__feature-icon">{icon}</span>
              <span className="login__feature-text">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side */}
      <div className="login__right">
        <div className="login__card">

          {/* Header */}
          <div className="login__header">
            <h2 className="login__title">
              {mode === 'login' && 'Welcome Back!'}
              {mode === 'signup' && 'Create Account'}
              {mode === 'forgot' && 'Reset Password'}
            </h2>
            <p className="login__subtitle">
              {mode === 'login' && 'Login to your CampusCart account'}
              {mode === 'signup' && 'Join thousands of students on CampusCart'}
              {mode === 'forgot' && 'Enter your alternate email to reset password'}
            </p>
          </div>

          {/* Form */}
          <div className="login__form">

            {/* Name — signup only */}
            {mode === 'signup' && (
              <div className="login__field">
                <label className="login__label">Full Name</label>
                <input
                  className="login__input"
                  name="name"
                  placeholder="e.g. Aditya Sharma"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
            )}

            {/* Email — login and signup */}
            {(mode === 'login' || mode === 'signup') && (
              <div className="login__field">
                <label className="login__label">University Email</label>
                <input
                  className="login__input"
                  name="email"
                  type="email"
                  placeholder="you@university.ac.in"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            )}

            {/* Password — login and signup */}
            {(mode === 'login' || mode === 'signup') && (
              <div className="login__field">
                <label className="login__label">Password</label>
                <input
                  className="login__input"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                />
              </div>
            )}

            {/* Forgot Password Fields */}
            {mode === 'forgot' && (
              <>
                <div className="login__field">
                  <label className="login__label">
                    Alternate Email
                  </label>
                  <input
                    className="login__input"
                    name="alternateEmail"
                    type="email"
                    placeholder="your.alternate@email.com"
                    value={form.alternateEmail}
                    onChange={handleChange}
                  />
                </div>
                <div className="login__field">
                  <label className="login__label">New Password</label>
                  <input
                    className="login__input"
                    name="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    value={form.newPassword}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            {/* Error Message */}
            {errorMsg && (
              <div className="login__error">
                ⚠️ {errorMsg}
              </div>
            )}

            {/* Success Message */}
            {successMsg && (
              <div className="login__success">
                ✅ {successMsg}
              </div>
            )}

            {/* Forgot Password Link — login only */}
            {mode === 'login' && (
              <div className="login__forgot">
                <span onClick={() => {
                  setMode('forgot')
                  setErrorMsg('')
                }}>
                  Forgot password?
                </span>
              </div>
            )}

            {/* Submit Button */}
            <button
              className="login__submit"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Please wait...' :
                mode === 'login' ? '🔑 Login' :
                mode === 'signup' ? '🚀 Create Account' :
                '🔄 Reset Password'}
            </button>

            {/* Divider */}
            <div className="login__divider"><span>or</span></div>

            {/* Toggle between login and signup */}
            {mode !== 'forgot' && (
              <p className="login__toggle">
                {mode === 'signup'
                  ? 'Already have an account?'
                  : "Don't have an account?"}
                <button
                  className="login__toggle-btn"
                  onClick={() => {
                    setMode(mode === 'login' ? 'signup' : 'login')
                    setErrorMsg('')
                    setForm({
                      name: '',
                      email: '',
                      password: '',
                      alternateEmail: '',
                      newPassword: ''
                    })
                  }}
                >
                  {mode === 'signup' ? 'Login' : 'Sign Up'}
                </button>
              </p>
            )}

            {/* Back to Login — forgot mode */}
            {mode === 'forgot' && (
              <p className="login__toggle">
                Remember your password?
                <button
                  className="login__toggle-btn"
                  onClick={() => {
                    setMode('login')
                    setErrorMsg('')
                  }}
                >
                  Back to Login
                </button>
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}