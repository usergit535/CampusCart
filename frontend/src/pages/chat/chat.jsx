import { useState, useEffect, useRef } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Send, ArrowLeft } from 'lucide-react'
import { io } from 'socket.io-client'
import Navbar from '../../components/Navbar'
import { useAuth } from '../../hooks/useAuth'
import { products } from '../../data/products'
import './chat.css'

let socket

export default function Chat() {
  const { sellerId } = useParams()
  const [searchParams] = useSearchParams()
  const productId = searchParams.get('product')
  const { user, isLoggedIn } = useAuth()
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [connected, setConnected] = useState(false)
  const messagesEndRef = useRef(null)
  const typingTimeoutRef = useRef(null)

  // find product details
  const product = products.find(p => String(p.id) === productId)

  // scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (!isLoggedIn || !user) return

    // connect to socket
    socket = io('http://localhost:4000', {
      transports: ['websocket']
    })

    socket.on('connect', () => {
      setConnected(true)
      socket.emit('join', user._id)
    })

    socket.on('disconnect', () => {
      setConnected(false)
    })

    // receive message
    socket.on('receiveMessage', (message) => {
      setMessages(prev => [...prev, message])
    })

    // message sent confirmation
    socket.on('messageSent', (message) => {
      setMessages(prev => [...prev, message])
    })

    // typing indicators
    socket.on('userTyping', () => {
      setIsTyping(true)
    })

    socket.on('userStopTyping', () => {
      setIsTyping(false)
    })

    // load previous messages
    const token = localStorage.getItem('accessToken')
    fetch(
      `http://localhost:4000/chat/${sellerId}?productId=${productId || ''}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    )
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setMessages(data)
      })
      .catch(err => console.log(err))

    return () => {
      socket.disconnect()
    }
  }, [isLoggedIn, user, sellerId])

  const handleSend = () => {
    if (!newMessage.trim() || !user) return

    socket.emit('sendMessage', {
      senderId: user._id,
      receiverId: sellerId,
      message: newMessage,
      productId: productId || ''
    })

    // stop typing
    socket.emit('stopTyping', {
      senderId: user._id,
      receiverId: sellerId
    })

    setNewMessage('')
  }

  const handleTyping = (e) => {
    setNewMessage(e.target.value)

    if (!user) return

    // emit typing
    socket.emit('typing', {
      senderId: user._id,
      receiverId: sellerId
    })

    // stop typing after 2 seconds
    clearTimeout(typingTimeoutRef.current)
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stopTyping', {
        senderId: user._id,
        receiverId: sellerId
      })
    }, 2000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="page-wrapper">
        <Navbar />
        <div className="empty-state">
          <div className="empty-state__icon">💬</div>
          <h2 className="empty-state__title">Login to chat</h2>
          <p className="empty-state__subtitle">
            You need to be logged in to chat with sellers
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-wrapper">
      <Navbar />

      <div className="chat container">

        {/* Product Info Bar */}
        {product && (
          <div className="chat__product">
            <img
              src={product.image}
              alt={product.title}
              className="chat__product-image"
            />
            <div className="chat__product-info">
              <h3 className="chat__product-title">{product.title}</h3>
              <p className="chat__product-price">₹{product.price}</p>
            </div>
            <span className="chat__product-seller">
              Seller: {product.seller}
            </span>
          </div>
        )}

        {/* Chat Box */}
        <div className="chat__box">

          {/* Messages */}
          <div className="chat__messages">
            {messages.length === 0 && (
              <div className="chat__empty">
                <p>👋 Start the conversation!</p>
                <p>Ask about the product condition, price, or pickup location.</p>
              </div>
            )}

            {messages.map((msg, index) => {
              const isMine = String(msg.senderId) === String(user?._id)
              return (
                <div
                  key={index}
                  className={`chat__message ${
                    isMine
                      ? 'chat__message--mine'
                      : 'chat__message--theirs'
                  }`}
                >
                  <div className="chat__bubble">
                    {msg.message}
                  </div>
                  <span className="chat__time">
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              )
            })}

            {/* Typing indicator */}
            {isTyping && (
              <div className="chat__message chat__message--theirs">
                <div className="chat__bubble chat__bubble--typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="chat__input-area">
            <input
              className="chat__input"
              placeholder="Type a message..."
              value={newMessage}
              onChange={handleTyping}
              onKeyPress={handleKeyPress}
            />
            <button
              className="chat__send-btn"
              onClick={handleSend}
              disabled={!newMessage.trim()}
            >
              <Send size={18} />
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}