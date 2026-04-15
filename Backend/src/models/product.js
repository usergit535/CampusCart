import mongoose from 'mongoose'

const Schema = mongoose.Schema

const ProductSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true
  },
  originalPrice: {
    type: Number,
    default: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['Books', 'Electronics', 'Tech Gadgets', 'Hostel Essentials']
  },
  condition: {
    type: String,
    required: true,
    enum: ['Brand New', 'Like New', 'Good', 'Fair']
  },
  images: [{
    url: String,
    publicId: String
  }],
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  },
  location: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    default: 'active',
    enum: ['active', 'sold', 'inactive']
  },
  views: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0
  }
}, { timestamps: true })

const Product = mongoose.model('product', ProductSchema)
export default Product