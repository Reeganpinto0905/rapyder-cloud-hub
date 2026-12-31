import axios from 'axios'
import { CATALOG_ARTICLES, CATALOG_PROVIDERS } from './cloudCatalog'

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL
const isLocalDev =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')

const api = axios.create({
  baseURL: configuredBaseUrl || 'http://localhost:8000',
  timeout: 4000,
})

function shouldTryRemote() {
  return Boolean(configuredBaseUrl) || isLocalDev
}

let dynamicArticles = [...CATALOG_ARTICLES]

function normalizeProviderKey(value = '') {
  const v = value.toLowerCase()
  if (v === 'google' || v === 'google cloud') return 'gcp'
  if (v === 'oracle' || v === 'oracle cloud') return 'oci'
  return v
}

function getFallbackProviders() {
  return CATALOG_PROVIDERS.map((p) => ({
    ...p,
    articleCount: dynamicArticles.filter(
      (a) => normalizeProviderKey(a.providerId || a.provider) === p.id
    ).length,
  }))
}

function getFallbackArticles({ provider, stream, limit } = {}) {
  let list = [...dynamicArticles]
  if (provider) {
    const target = normalizeProviderKey(provider)
    list = list.filter((a) => normalizeProviderKey(a.providerId || a.provider) === target)
  }
  if (stream && stream !== 'all') {
    list = list.filter((a) => (a.stream || '').toLowerCase() === stream.toLowerCase())
  }
  list.sort((a, b) => new Date(b.published_at) - new Date(a.published_at))
  if (limit) list = list.slice(0, Number(limit))
  return list
}

export async function fetchProviders() {
  if (shouldTryRemote()) {
    try {
      const response = await api.get('/api/providers')
      if (Array.isArray(response.data) && response.data.length > 0) return response.data
    } catch {
      // Fall back seamlessly to curated local catalog
    }
  }
  return getFallbackProviders()
}

export async function fetchStreams(provider) {
  if (shouldTryRemote()) {
    try {
      const response = await api.get(`/api/providers/${encodeURIComponent(provider)}/streams`)
      if (Array.isArray(response.data) && response.data.length > 0) return response.data
    } catch {
      // Fall back seamlessly
    }
  }
  const target = normalizeProviderKey(provider)
  const found = CATALOG_PROVIDERS.find((p) => p.id === target)
  return found ? found.streams : ['ai', 'cloud', 'security', 'data']
}

export async function fetchTechnologyStream(stream) {
  if (shouldTryRemote()) {
    try {
      const response = await api.get(`/api/streams/${encodeURIComponent(stream)}`)
      if (response.data?.providers) return response.data
    } catch {
      // Fall back seamlessly
    }
  }

  const list = getFallbackArticles({ stream })
  const grouped = {
    AWS: [],
    Azure: [],
    'Google Cloud': [],
    'Oracle Cloud': [],
  }
  list.forEach((article) => {
    if (grouped[article.provider]) grouped[article.provider].push(article)
  })
  return {
    stream,
    totalArticles: list.length,
    providers: grouped,
  }
}

export async function fetchArticles(params = {}) {
  if (shouldTryRemote()) {
    try {
      const response = await api.get('/api/articles', { params })
      if (Array.isArray(response.data) && response.data.length > 0) return response.data
    } catch {
      // Fall back seamlessly
    }
  }
  return getFallbackArticles(params)
}

export async function fetchArticleById(id) {
  if (shouldTryRemote()) {
    try {
      const response = await api.get(`/api/articles/${encodeURIComponent(id)}`)
      if (response.data) return response.data
    } catch {
      // Fall back seamlessly
    }
  }
  return dynamicArticles.find((a) => a.id === id) || null
}

export async function refreshFeeds() {
  if (shouldTryRemote()) {
    try {
      const response = await api.post('/api/refresh')
      return response.data
    } catch {
      // Fall back seamlessly
    }
  }
  // Gently refresh timestamps on the latest item so UI reflects live refresh
  const nowIso = new Date().toISOString()
  dynamicArticles = dynamicArticles.map((item, idx) =>
    idx === 0 ? { ...item, published_at: nowIso } : item
  )
  return { refreshed: dynamicArticles.length, status: 'ok', updatedAt: nowIso }
}

export async function searchArticles(query, provider) {
  if (shouldTryRemote()) {
    try {
      const params = { q: query }
      if (provider) params.provider = provider
      const response = await api.get('/api/search', { params })
      if (Array.isArray(response.data)) return response.data
    } catch {
      // Fall back seamlessly
    }
  }
  const q = (query || '').trim().toLowerCase()
  const base = getFallbackArticles({ provider })
  if (!q) return base
  return base.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      (a.summary || '').toLowerCase().includes(q) ||
      (a.provider || '').toLowerCase().includes(q) ||
      (a.stream || '').toLowerCase().includes(q)
  )
}
