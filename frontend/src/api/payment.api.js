import api from './axiosInstance'

export const createOrder = (data) => api.post('/payment/create-order', data)
export const verifyPayment = (data) => api.post('/payment/verify', data)
export const lockProduct = (data) =>
  api.post('/payment/lock', data)

export const unlockProduct = (data) =>
  api.post('/payment/unlock', data)

export const checkLock = (productId) =>
  api.get(`/payment/lock/${productId}`)