import { X } from 'lucide-react'
import './PostAdModal.css'

export default function PostAdModal({ onClose }) {
  return (
    <div className="modal__backdrop" onClick={onClose}>
      <div
        className="modal__body"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal__header">
          <h2 className="modal__title">Post Your Ad 🎒</h2>
          <button className="modal__close" onClick={onClose}>
            <X size={15} color="#64748B" />
          </button>
        </div>

        {/* Fields */}
        {['Item Title', 'Price (₹)', 'Location / Hostel'].map(label => (
          <div key={label} className="modal__field">
            <label className="modal__label">{label}</label>
            <input
              className="modal__input"
              placeholder={`Enter ${label.toLowerCase()}`}
            />
          </div>
        ))}

        {/* Submit */}
        <button className="modal__submit">
          🚀 Publish Listing
        </button>
      </div>
    </div>
  )
}