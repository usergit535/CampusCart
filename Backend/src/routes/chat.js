import express from 'express'
const router = express.Router()

import Chat from '../controllers/chat/index.js'
import { verifyAccessToken } from '../helpers/jwt.js'

router.get('/conversations', verifyAccessToken, Chat.GetAllConversations)
router.get('/:other_user_id', verifyAccessToken, Chat.GetConversation)
router.put('/read/:conversationId', verifyAccessToken, Chat.MarkAsRead)

export default router