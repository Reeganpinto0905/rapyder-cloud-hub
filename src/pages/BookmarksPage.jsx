import { Bookmark } from 'lucide-react'
import { useBookmarks } from '../hooks/useBookmarks'
import ArticleGrid from '../components/ArticleGrid'

function BookmarksPage() {
  const { bookmarkList } = useBookmarks()

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-500 shadow-lg shadow-sky-500/30">
            <Bookmark className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="text-sm uppercase tracking-[0.24em] text-slate-400">Saved knowledge</div>
            <h1 className="mt-1 text-3xl font-bold text-white">Bookmarks</h1>
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-slate-400">
          {bookmarkList.length
            ? `You have ${bookmarkList.length} saved article${bookmarkList.length === 1 ? '' : 's'}. Tap the bookmark icon on any article to remove it from this list.`
            : 'Articles you bookmark from the feed will show up here, so you can come back and finish reading later.'}
        </p>
      </div>

      {bookmarkList.length ? (
        <ArticleGrid articles={bookmarkList} />
      ) : (
        <div className="rounded-[32px] border border-dashed border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-20 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/10 text-4xl">
            🔖
          </div>
          <h3 className="mt-6 text-2xl font-bold text-white">No bookmarks yet</h3>
          <p className="mx-auto mt-3 max-w-lg text-slate-400">
            Browse the dashboard and tap the bookmark icon on any article card to save it here for later.
          </p>
        </div>
      )}
    </div>
  )
}

export default BookmarksPage