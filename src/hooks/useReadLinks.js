import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'rapyder-read-links'

export function useReadLinks() {
  const [readLinks, setReadLinks] = useState(() => {
    if (typeof window === 'undefined') return {}
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readLinks))
  }, [readLinks])

  const markRead = useCallback((linkKey) => {
    if (!linkKey) return
    setReadLinks((current) => ({ ...current, [linkKey]: true }))
  }, [])

  const isRead = useCallback((linkKey) => !!readLinks[linkKey], [readLinks])

  return { readLinks, markRead, isRead }
}

export function getArticleLinkKey(article) {
  return article?.id || article?.link || article?.title || ''
}
