import { useEffect, useMemo, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ProgressSpinner } from 'primereact/progressspinner'
import { LayoutDashboard } from 'lucide-react'
import { fetchTechnologyStream } from '../lib/api'
import ArticleGrid from '../components/ArticleGrid'

const STREAM_LABELS = {
  ai: 'AI & Machine Learning',
  cloud: 'Cloud & DevOps',
  security: 'Security',
  web: 'Web & Frontend',
  data: 'Data & Analytics',
}

function articleTimestamp(article) {
  const value = article.published_at || article.published
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 0 : date.getTime()
}

function TechnologyPage() {
  const { stream } = useParams()
  const navigate = useNavigate()
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!stream) {
      navigate('/')
      return
    }

    setLoading(true)
    setError(null)
    fetchTechnologyStream(stream)
      .then((result) => {
        const allArticles = []

        if (result?.providers) {
          Object.values(result.providers).forEach((providerArticles) => {
            allArticles.push(...providerArticles)
          })
        }

        setArticles(allArticles)
      })
      .catch((err) => {
        setError(err?.message || 'Unable to load technology stream')
      })
      .finally(() => setLoading(false))
  }, [stream, navigate])

  // Flatten across all providers and sort newest-first, rather than
  // grouping by provider into separate sections.
  const sortedArticles = useMemo(() => {
    return [...articles].sort((a, b) => articleTimestamp(b) - articleTimestamp(a))
  }, [articles])

  const providerCounts = useMemo(() => {
    return articles.reduce((counts, article) => {
      const providerId = article.provider || 'unknown'
      counts[providerId] = (counts[providerId] || 0) + 1
      return counts
    }, {})
  }, [articles])

  const streamTitle = STREAM_LABELS[stream] || stream

  return (
    <div className="space-y-8">
      <div className="glass-specular flex flex-col gap-4 rounded-[28px] border border-[var(--border)] bg-[var(--glass)] p-6 backdrop-blur-3xl md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text)]">
            {stream === 'all' ? 'All Cloud Topics' : streamTitle}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)]">
            {stream === 'all'
              ? 'Latest articles from every cloud provider, newest first.'
              : `Curated articles across providers for ${streamTitle}, newest first.`}
          </p>
          {!loading && !error && articles.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.entries(providerCounts).map(([providerId, count]) => (
                <span
                  key={providerId}
                  className="rounded-full border border-[var(--border)] bg-[var(--glass)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {providerId}: {count}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <Link
          to="/"
          className="
            inline-flex
            shrink-0
            items-center
            gap-2
            rounded-2xl
            border
            border-sky-400/30
            bg-sky-500/10
            px-5
            py-3
            text-sm
            font-semibold
            text-sky-300
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:border-sky-400/50
            hover:bg-sky-500/20
            hover:shadow-lg
            hover:shadow-sky-500/20
          "
        >
          <LayoutDashboard className="h-4 w-4" />
          Back to dashboard
        </Link>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-dashed border-white/10 bg-slate-950 p-10 text-center">
          <ProgressSpinner />
          <p className="mt-4 text-sm text-slate-400">Loading stream articles…</p>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-500/30 bg-red-950/20 p-8 text-center text-red-300">
          <p className="text-lg font-semibold">{error}</p>
          <p className="mt-2 text-sm">Try another technology stream from the homepage.</p>
        </div>
      ) : !sortedArticles.length ? (
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-8 text-center text-slate-200">
          <p className="text-lg font-semibold">No articles found.</p>
          <p className="mt-2 text-sm text-slate-400">This stream has no content in the current cache.</p>
        </div>
      ) : (
        <ArticleGrid articles={sortedArticles} />
      )}
    </div>
  )
}

export default TechnologyPage