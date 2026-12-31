import { Bookmark } from 'lucide-react'
import { useBookmarks } from '../hooks/useBookmarks'
import ArticleGrid from '../components/ArticleGrid'

function BookmarksPage() {
  const { bookmarkList } = useBookmarks()

  return (
    <div className="space-y-8">
      <div className="card-tactile rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] shadow-lg shadow-[var(--accent-20)]">
            <Bookmark className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Saved stories</div>
            <h1 className="mt-1 text-3xl font-bold text-[var(--text)]">Bookmarks</h1>
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-[var(--text-secondary)]">
          {bookmarkList.length
            ? `You have ${bookmarkList.length} saved story${bookmarkList.length === 1 ? '' : 's'}. Tap the bookmark icon on any card to remove it from this list.`
            : 'Stories you bookmark from the feed will show up here so you can come back and finish reading later.'}
        </p>
      </div>

      {bookmarkList.length ? (
        <ArticleGrid articles={bookmarkList} />
      ) : (
        <div className="card-tactile rounded-[32px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-20 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent-10)] text-4xl">
            🔖
          </div>
          <h3 className="mt-6 text-2xl font-bold text-[var(--text)]">No bookmarks yet</h3>
          <p className="mx-auto mt-3 max-w-lg text-[var(--text-secondary)]">
            Browse the dashboard and tap the bookmark icon on any story card to save it here for later.
          </p>
        </div>
      )}
    </div>
  )
}

export default BookmarksPage