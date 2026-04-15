import { Server } from 'socket.io'
import Message from './models/message.js'

const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: 'http://localhost:5173',
      methods: ['GET', 'POST']
    }
  })

  // online users map
  const onlineUsers = new Map()

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    // user joins with their user_id
    socket.on('join', (userId) => {
      onlineUsers.set(userId, socket.id)
      socket.join(userId)
      console.log(`User ${userId} joined`)
    })

    // send message
    socket.on('sendMessage', async (data) => {
      const {
        senderId,
        receiverId,
        message,
        productId
      } = data

      try {
        const conversationId = [senderId, receiverId].sort().join('_')

        // save to database
        const newMessage = new Message({
          conversationId,
          senderId,
          receiverId,
          productId: productId || '',
          message
        })
        await newMessage.save()

        // send to receiver if online
        const receiverSocketId = onlineUsers.get(receiverId)
        if (receiverSocketId) {
          io.to(receiverSocketId).emit('receiveMessage', newMessage)
        }

        // send back to sender
        socket.emit('messageSent', newMessage)

      } catch (err) {
        console.error('Message save error:', err)
        socket.emit('messageError', { error: 'Failed to send message' })
      }
    })

    // typing indicator
    socket.on('typing', ({ senderId, receiverId }) => {
      const receiverSocketId = onlineUsers.get(receiverId)
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('userTyping', { senderId })
      }
    })

    // stop typing
    socket.on('stopTyping', ({ senderId, receiverId }) => {
      const receiverSocketId = onlineUsers.get(receiverId)
      if (receiverSocketId) {
        io.to(receiverSocketId).emit('userStopTyping', { senderId })
      }
    })

    // disconnect
    socket.on('disconnect', () => {
      onlineUsers.forEach((socketId, userId) => {
        if (socketId === socket.id) {
          onlineUsers.delete(userId)
        }
      })
      console.log('User disconnected:', socket.id)
    })
  })

  return io
}

export default initSocket