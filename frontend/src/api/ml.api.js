import axios from 'axios'

const mlApi = axios.create({
  baseURL: 'http://localhost:5001'
})

export const predictPrice = (data) => mlApi.post('/predict-price', data)
export const smartSearch = (query) => mlApi.post('/smart-search', { query })
export const getRecommendations = (data) => mlApi.post('/recommend', data)