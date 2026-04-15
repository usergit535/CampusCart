import api from './axiosInstance'

// get all products from backend
export const getProducts = (params) =>
  api.get('/product', { params })

// get single product
export const getProduct = (id) =>
  api.get(`/product/${id}`)

// create product with images
export const createProduct = (formData) =>
  api.post('/product', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })

// update product
export const updateProduct = (id, formData) =>
  api.put(`/product/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })

// delete product
export const deleteProduct = (id) =>
  api.delete(`/product/${id}`)

// get my listings
export const getMyListings = () =>
  api.get('/product/seller/my-listings')

// mark as sold
export const markAsSold = (id) =>
  api.put(`/product/${id}/sold`)