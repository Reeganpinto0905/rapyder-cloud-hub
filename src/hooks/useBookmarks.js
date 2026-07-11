import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'rapyder-bookmarks'

function getBookmarkKey(article) {
  return article?.id || article?.link || article?.title || ''
}

export function useBookmarks() {
  const [bookmarkList, setBookmarkList] = useState(() => {
    if (typeof window === 'undefined') return []
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarkList))
  }, [bookmarkList])

  const isBookmarked = useCallback(
    (linkKey) => bookmarkList.some((article) => getBookmarkKey(article) === linkKey),
    [bookmarkList]
  )

  const toggleBookmark = useCallback((article) => {
    const key = getBookmarkKey(article)
    if (!key) return

    setBookmarkList((current) => {
      const exists = current.some((item) => getBookmarkKey(item) === key)
      if (exists) {
        return current.filter((item) => getBookmarkKey(item) !== key)
      }

      return [article, ...current]
    })
  }, [])

  return { bookmarkList, isBookmarked, toggleBookmark }
}