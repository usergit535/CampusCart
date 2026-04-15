import { useState, useEffect } from 'react'
import { Clock, Lock, Unlock } from 'lucide-react'
import './PaymentLockTimer.css'

export default function PaymentLockTimer({
  lockedUntil,
  onExpire,
  onUnlock
}) {
  const [timeLeft, setTimeLeft] = useState(0)

  useEffect(() => {
    if (!lockedUntil) return

    const calcTimeLeft = () => {
      const diff = new Date(lockedUntil) - new Date()
      return Math.max(0, diff)
    }

    setTimeLeft(calcTimeLeft())

    const timer = setInterval(() => {
      const remaining = calcTimeLeft()
      setTimeLeft(remaining)
      if (remaining === 0) {
        clearInterval(timer)
        onExpire?.()
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [lockedUntil])

  const minutes = Math.floor(timeLeft / 60000)
  const seconds = Math.floor((timeLeft % 60000) / 1000)
  const progress = (timeLeft / (10 * 60 * 1000)) * 100

  return (
    <div className="lock-timer">
      <div className="lock-timer__header">
        <Lock size={16} color="#FF6B35" />
        <span className="lock-timer__title">
          Item reserved for you!
        </span>
      </div>

      <div className="lock-timer__progress">
        <div
          className="lock-timer__progress-bar"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="lock-timer__time">
        <Clock size={14} />
        <span>
          {String(minutes).padStart(2, '0')}:
          {String(seconds).padStart(2, '0')} remaining
        </span>
      </div>

      <p className="lock-timer__text">
        Complete your payment before the timer expires
      </p>

      <button
        className="lock-timer__release"
        onClick={onUnlock}
      >
        <Unlock size={14} />
        Release Item
      </button>
    </div>
  )
}