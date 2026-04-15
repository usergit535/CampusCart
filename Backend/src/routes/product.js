import express from 'express'
const router = express.Router()

import Product from '../controllers/product/index.js'
import { verifyAccessToken } from '../helpers/jwt.js'
import { upload } from '../services/cloudinary.js'

// public routes
router.get('/', Product.GetList)
router.get('/:product_id', Product.Get)

// protected routes
router.post(
  '/',
  verifyAccessToken,
  upload.array('images', 5),
  Product.Create
)
router.put(
  '/:product_id',
  verifyAccessToken,
  upload.array('images', 5),
  Product.Update
)
router.delete('/:product_id', verifyAccessToken, Product.Delete)
router.get('/seller/my-listings', verifyAccessToken, Product.GetMyListings)
router.put('/:product_id/sold', verifyAccessToken, Product.MarkAsSold)

export default router