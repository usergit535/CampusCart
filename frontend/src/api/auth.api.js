import api from './axiosInstance'

export const registerUser = (data) => api.post('/api/auth/register', data)
export const loginUser = (data) => api.post('/api/auth/login', data)
export const logoutUser = (data) => api.post('/api/auth/logout', data)
export const getMe = () => api.get('/api/auth/me')
export const refreshToken = (data) => api.post('/api/auth/refresh_token', data)
export const updateProfile = (data) => api.put('/api/auth/update-profile', data)
export const forgotPassword = (data) => api.post('/api/auth/forgot-password', data)