import Product from '../../models/product.js'
import cloudinary from '../../services/cloudinary.js'
import Boom from 'boom'

// Create product
const Create = async (req, res, next) => {
  try {
    const { user_id } = req.payload
    const {
      title, description, price,
      originalPrice, category, condition, location
    } = req.body

    // handle uploaded images
    const images = req.files ? req.files.map(file => ({
      url: file.path,
      publicId: file.filename
    })) : []

    const product = new Product({
      title,
      description,
      price: parseFloat(price),
      originalPrice: parseFloat(originalPrice) || 0,
      category,
      condition,
      location,
      images,
      seller: user_id
    })

    const saved = await product.save()
    const populated = await saved.populate('seller', 'name email hostel')

    res.json(populated)
  } catch (e) {
    next(e)
  }
}

// Get single product
const Get = async (req, res, next) => {
  const { product_id } = req.params

  if (!product_id) {
    return next(Boom.badRequest('Missing product_id'))
  }

  try {
    const product = await Product
      .findById(product_id)
      .populate('seller', 'name email hostel phone')

    if (!product) {
      throw Boom.notFound('Product not found')
    }

    // increment views
    await Product.findByIdAndUpdate(product_id, { $inc: { views: 1 } })

    res.json(product)
  } catch (e) {
    next(e)
  }
}

// Update product
const Update = async (req, res, next) => {
  const { product_id } = req.params
  const { user_id } = req.payload

  try {
    const product = await Product.findById(product_id)

    if (!product) {
      throw Boom.notFound('Product not found')
    }

    if (String(product.seller) !== String(user_id)) {
      throw Boom.unauthorized('Not your listing')
    }

    // handle new images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => ({
        url: file.path,
        publicId: file.filename
      }))
      req.body.images = [...(product.images || []), ...newImages]
    }

    const updated = await Product.findByIdAndUpdate(
      product_id,
      req.body,
      { new: true }
    ).populate('seller', 'name email hostel')

    res.json(updated)
  } catch (e) {
    next(e)
  }
}

// Delete product
const Delete = async (req, res, next) => {
  const { product_id } = req.params
  const { user_id } = req.payload

  try {
    const product = await Product.findById(product_id)

    if (!product) {
      throw Boom.notFound('Product not found')
    }

    if (String(product.seller) !== String(user_id)) {
      throw Boom.unauthorized('Not your listing')
    }

    // delete images from cloudinary
    for (const image of product.images || []) {
      if (image.publicId) {
        await cloudinary.uploader.destroy(image.publicId)
      }
    }

    await Product.findByIdAndDelete(product_id)
    res.json({ message: 'Product deleted successfully' })
  } catch (e) {
    next(e)
  }
}

// Get all products
const GetList = async (req, res, next) => {
  let { page = 1, category, condition, minPrice, maxPrice } = req.query
  const limit = 12

  if (page < 1) page = 1
  const skip = (parseInt(page) - 1) * limit

  try {
    const filter = { status: 'active' }

    if (category) filter.category = category
    if (condition) filter.condition = condition
    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = parseFloat(minPrice)
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice)
    }

    const products = await Product
      .find(filter)
      .populate('seller', 'name hostel')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const total = await Product.countDocuments(filter)

    res.json({ products, total, page: parseInt(page) })
  } catch (e) {
    next(e)
  }
}

// Get seller's own listings
const GetMyListings = async (req, res, next) => {
  const { user_id } = req.payload

  try {
    const products = await Product
      .find({ seller: user_id })
      .sort({ createdAt: -1 })

    res.json(products)
  } catch (e) {
    next(e)
  }
}

// Mark as sold
const MarkAsSold = async (req, res, next) => {
  const { product_id } = req.params
  const { user_id } = req.payload

  try {
    const product = await Product.findById(product_id)

    if (String(product.seller) !== String(user_id)) {
      throw Boom.unauthorized('Not your listing')
    }

    const updated = await Product.findByIdAndUpdate(
      product_id,
      { status: 'sold' },
      { new: true }
    )

    res.json(updated)
  } catch (e) {
    next(e)
  }
}

export default {
  Create,
  Get,
  Update,
  Delete,
  GetList,
  GetMyListings,
  MarkAsSold
}