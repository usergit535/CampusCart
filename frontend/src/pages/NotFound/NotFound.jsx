import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import './NotFound.css'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="notfound">
        <div className="notfound__icon">🎒</div>
        <h1 className="notfound__title">404</h1>
        <h2 className="notfound__subtitle">
          This page went off-campus
        </h2>
        <p className="notfound__text">
          Looks like this page packed its bags and left the hostel.
        </p>
        <button
          className="btn-primary"
          onClick={() => navigate('/')}
        >
          Take me Home
        </button>
      </main>

      <Footer />
    </div>
  )
}