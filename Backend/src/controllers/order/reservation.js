import { redisClient } from '../../config/redis.js'; // Ensure your redis client is exported
import Book from '../../models/book.js';
import Boom from 'boom';

export const reserveBook = async (req, res, next) => {
  const { bookId } = req.params;
  const userId = req.payload.user_id; // From your auth middleware
  const lockKey = `lock:book:${bookId}`;

  try {
    // 1. Try to set a lock in Redis (NX = Only if not exists, EX = Expire in 600s)
    const isLocked = await redisClient.set(lockKey, userId, {
      NX: true,
      EX: 600 
    });

    if (!isLocked) {
      throw Boom.conflict("This item is currently being purchased by another student.");
    }

    // 2. Decrement the quantity in MongoDB
    const book = await Book.findOneAndUpdate(
      { _id: bookId, quantity: { $gt: 0 } },
      { $inc: { quantity: -1 } },
      { new: true }
    );

    if (!book) {
      // If book is out of stock, remove the redis lock we just made
      await redisClient.del(lockKey);
      throw Boom.badRequest("Item is out of stock.");
    }

    res.json({ message: "Item reserved for 10 minutes", expiresAt: Date.now() + 600000 });
  } catch (e) {
    next(e);
  }
};