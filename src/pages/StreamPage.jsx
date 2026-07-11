import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Card } from 'primereact/card'
import { ProgressSpinner } from 'primereact/progressspinner'
import { useAsync } from '../hooks/useAsync'
import { fetchArticles, fetchStreams } from '../lib/api'
import { formatDate } from '../utils/date'
import { useReadLinks, getArticleLinkKey } from '../hooks/useReadLinks'

function StreamPage() {
  const { provider, stream } = useParams()
  const streamLabel = useMemo(() => stream?.replace(/[-_]/g, ' '), [stream])
  const {
    data: providerStreams,
    loading: loadingStreams,
    error: streamsError,
  } = useAsync(() => fetchStreams(provider), [provider])
  const {
    data: articles,
    loading: loadingArticles,
    error: articlesError,
  } = useAsync(() => fetchArticles({ provider, stream }), [provider, stream])
  const { markRead, isRead } = useReadLinks()

  if (loadingStreams || loadingArticles) {
    return (
      <div className="rounded-3xl border border-slate-700 bg-slate-950 p-14 text-center text-slate-400">
        <ProgressSpinner />
      </div>
    )
  }

  if (streamsError || articlesError) {
    return (
      <div className="rounded-3xl border border-red-500 bg-slate-950 p-14 text-center text-red-300">
        Unable to load stream content.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-700 bg-slate-950 p-8">
        <div className="text-slate-400 text-sm uppercase tracking-[0.24em]">Stream details</div>
        <h1 className="mt-3 text-3xl font-semibold text-white">{streamLabel}</h1>
        <p className="mt-3 text-slate-300">Articles and insights from this channel across the {provider} provider.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-700 bg-slate-950 p-6">
            <div className="text-slate-300 text-sm uppercase tracking-[0.24em]">Stream articles</div>
            <div className="mt-4 space-y-4">
              {articles?.map((article) => (
                <a
                  key={article.id}
                  href={article.link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => markRead(getArticleLinkKey(article))}
                  className={`block rounded-2xl border px-4 py-4 transition ${isRead(getArticleLinkKey(article)) ? 'border-slate-700 bg-slate-900/80 text-slate-500 hover:border-slate-500' : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-500'}`}
                >
                  <div className={`font-semibold ${isRead(getArticleLinkKey(article)) ? 'text-slate-400' : 'text-white'}`}>{article.title}</div>
                  <div className="text-slate-400 text-sm">{formatDate(article.published_at || article.published)}</div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-700 bg-slate-950 p-6">
          <div className="text-slate-300 text-sm uppercase tracking-[0.24em]">Stream channels</div>
          <div className="mt-4 space-y-3">
            {providerStreams?.map((providerStream) => (
              <div key={providerStream} className="rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-200">
                {providerStream}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default StreamPage
