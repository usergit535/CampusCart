import Message from '../../models/message.js'
import Boom from 'boom'

// get conversation between two users
const GetConversation = async (req, res, next) => {
  const { user_id } = req.payload
  const { other_user_id } = req.params
  const { productId } = req.query

  try {
    const conversationId = [user_id, other_user_id].sort().join('_')

    const messages = await Message.find({
      conversationId,
      ...(productId && { productId })
    }).sort({ createdAt: 1 })

    res.json(messages)
  } catch (e) {
    next(e)
  }
}

// get all conversations for a user
const GetAllConversations = async (req, res, next) => {
  const { user_id } = req.payload

  try {
    const messages = await Message.aggregate([
      {
        $match: {
          $or: [
            { senderId: user_id },
            { receiverId: user_id }
          ]
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $group: {
          _id: '$conversationId',
          lastMessage: { $first: '$$ROOT' }
        }
      }
    ])

    res.json(messages)
  } catch (e) {
    next(e)
  }
}

// mark messages as read
const MarkAsRead = async (req, res, next) => {
  const { user_id } = req.payload
  const { conversationId } = req.params

  try {
    await Message.updateMany(
      { conversationId, receiverId: user_id },
      { read: true }
    )
    res.json({ message: 'Messages marked as read' })
  } catch (e) {
    next(e)
  }
}

export default {
  GetConversation,
  GetAllConversations,
  MarkAsRead
}