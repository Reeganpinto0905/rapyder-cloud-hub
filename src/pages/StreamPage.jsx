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
      <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-14 text-center text-[var(--text-secondary)]">
        <ProgressSpinner />
      </div>
    )
  }

  if (streamsError || articlesError) {
    return (
      <div className="rounded-3xl border border-[color-mix(in_srgb,var(--danger)_50%,transparent)] bg-[var(--surface)] p-14 text-center text-[var(--danger)]">
        Unable to load stream content.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="glass-specular rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8">
        <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Topic details</div>
        <h1 className="mt-3 text-3xl font-semibold text-[var(--text)]">{streamLabel}</h1>
        <p className="mt-3 text-[var(--text-secondary)]">Articles and insights from this channel across {provider}.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Stories in this topic</div>
            <div className="mt-4 space-y-4">
              {articles?.map((article) => (
                <a
                  key={article.id}
                  href={article.link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => markRead(getArticleLinkKey(article))}
                  className={`block rounded-2xl border px-4 py-4 transition ${isRead(getArticleLinkKey(article)) ? 'border-[var(--border)] bg-[var(--surface-elevated)]/60 text-[var(--text-muted)] hover:border-[var(--border-hover)]' : 'border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--accent-40)]'}`}
                >
                  <div className={`font-semibold ${isRead(getArticleLinkKey(article)) ? 'text-[var(--text-muted)]' : 'text-[var(--text)]'}`}>{article.title}</div>
                  <div className="text-sm text-[var(--text-muted)]">{formatDate(article.published_at || article.published)}</div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Available topics</div>
          <div className="mt-4 space-y-3">
            {providerStreams?.map((providerStream) => (
              <div key={providerStream} className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-[var(--text)]">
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
