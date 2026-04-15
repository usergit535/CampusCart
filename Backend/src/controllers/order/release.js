export const releaseReservation = async (req, res, next) => {
  const { bookId } = req.params;
  const lockKey = `lock:book:${bookId}`;

  try {
    const lockExists = await redisClient.exists(lockKey);
    if (lockExists) {
      await redisClient.del(lockKey);
      await Book.findByIdAndUpdate(bookId, { $inc: { quantity: 1 } });
    }
    res.json({ message: "Reservation released" });
  } catch (e) {
    next(e);
  }
};