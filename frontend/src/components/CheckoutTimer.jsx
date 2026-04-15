import { useState, useEffect } from 'react';

export default function CheckoutTimer({ onExpiry, initialSeconds = 600 }) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      onExpiry();
      return;
    }

    const timer = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className={`timer-badge ${seconds < 60 ? 'timer-urgent' : ''}`}>
      ⏱️ Reserved for: <strong>{formatTime(seconds)}</strong>
    </div>
  );
}