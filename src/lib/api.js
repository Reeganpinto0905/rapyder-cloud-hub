import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 12000,
})

export async function fetchProviders() {
  const response = await api.get('/api/providers')
  return response.data
}

export async function fetchStreams(provider) {
  const response = await api.get(`/api/providers/${encodeURIComponent(provider)}/streams`)
  return response.data
}

export async function fetchTechnologyStream(stream) {
  const response = await api.get(`/api/streams/${encodeURIComponent(stream)}`)
  return response.data
}

export async function fetchArticles(params = {}) {
  const response = await api.get('/api/articles', { params })
  return response.data
}

export async function fetchArticleById(id) {
  const response = await api.get(`/api/articles/${encodeURIComponent(id)}`)
  return response.data
}

export async function refreshFeeds() {
  const response = await api.post('/api/refresh')
  return response.data
}

export async function searchArticles(query, provider) {
  const params = { q: query }
  if (provider) params.provider = provider
  const response = await api.get('/api/search', { params })
  return response.data
}
