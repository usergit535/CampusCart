import Product from '../../models/product.js'
import Boom from 'boom'

// Lock product for 10 minutes
const LockProduct = async (req, res, next) => {
  const { product_id } = req.body
  const { user_id } = req.payload

  try {
    const product = await Product.findById(product_id)

    if (!product) {
      throw Boom.notFound('Product not found')
    }

    const now = new Date()

    // check if already locked by someone else
    if (
      product.lockedBy &&
      product.lockedUntil > now &&
      String(product.lockedBy) !== String(user_id)
    ) {
      const remainingMs = product.lockedUntil - now
      const remainingMins = Math.ceil(remainingMs / 60000)
      throw Boom.conflict(
        `Product is locked by another buyer. Try again in ${remainingMins} minute(s).`
      )
    }

    // lock for 10 minutes
    const lockUntil = new Date(now.getTime() + 10 * 60 * 1000)

    await Product.findByIdAndUpdate(product_id, {
      lockedBy: user_id,
      lockedUntil: lockUntil
    })

    res.json({
      success: true,
      message: 'Product locked for 10 minutes',
      lockedUntil: lockUntil
    })
  } catch (e) {
    next(e)
  }
}

// Unlock product (after payment or cancel)
const UnlockProduct = async (req, res, next) => {
  const { product_id } = req.body
  const { user_id } = req.payload

  try {
    const product = await Product.findById(product_id)

    if (!product) {
      throw Boom.notFound('Product not found')
    }

    // only the user who locked it can unlock
    if (String(product.lockedBy) !== String(user_id)) {
      throw Boom.unauthorized('You did not lock this product')
    }

    await Product.findByIdAndUpdate(product_id, {
      lockedBy: null,
      lockedUntil: null
    })

    res.json({ success: true, message: 'Product unlocked' })
  } catch (e) {
    next(e)
  }
}

// Check lock status
const CheckLock = async (req, res, next) => {
  const { product_id } = req.params
  const { user_id } = req.payload

  try {
    const product = await Product.findById(product_id)

    if (!product) {
      throw Boom.notFound('Product not found')
    }

    const now = new Date()
    const isLocked = product.lockedBy &&
      product.lockedUntil > now

    const isLockedByMe = isLocked &&
      String(product.lockedBy) === String(user_id)

    res.json({
      isLocked,
      isLockedByMe,
      lockedUntil: isLocked ? product.lockedUntil : null,
      remainingMs: isLocked
        ? product.lockedUntil - now
        : 0
    })
  } catch (e) {
    next(e)
  }
}

export default { LockProduct, UnlockProduct, CheckLock }