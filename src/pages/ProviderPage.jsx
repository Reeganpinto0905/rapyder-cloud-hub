import { useMemo, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAsync } from '../hooks/useAsync'
import { fetchStreams, fetchArticles, searchArticles } from '../lib/api'
import { ProgressSpinner } from 'primereact/progressspinner'
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import { AWSIcon, AzureIcon, GCPIcon, OCIIcon } from '../utils/providerIcons'
import { formatDate } from '../utils/date'
import { Search, X } from 'lucide-react'
import ArticleGrid from '../components/ArticleGrid'

const PROVIDER_THEMES = {
  aws: {
    iconWrap: 'bg-gradient-to-br from-amber-500 to-orange-500',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  },
  azure: {
    iconWrap: 'bg-gradient-to-br from-sky-500 to-blue-600',
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
  },
  gcp: {
    iconWrap: 'bg-gradient-to-br from-yellow-400 to-amber-400',
    badge: 'bg-yellow-400/10 text-yellow-200 border-yellow-400/20',
  },
  oci: {
    iconWrap: 'bg-gradient-to-br from-red-500 to-rose-600',
    badge: 'bg-red-500/10 text-red-300 border-red-500/20',
  },
}

function getProviderMeta(provider) {
  const map = {
    aws: { Icon: AWSIcon, desc: 'Amazon Web Services — official blogs and deep technical posts.' },
    azure: { Icon: AzureIcon, desc: 'Microsoft Azure — product updates, how-tos, and best practices.' },
    gcp: { Icon: GCPIcon, desc: 'Google Cloud — engineering insights, product launches, and tutorials.' },
    oci: { Icon: OCIIcon, desc: 'Oracle Cloud Infrastructure — enterprise cloud stories and updates.' },
  }
  return map[provider] || { Icon: AWSIcon, desc: '' }
}

function ProviderPage() {
  const { provider } = useParams()
  const {
    data: streams,
    loading: loadingStreams,
    error: streamsError,
  } = useAsync(() => fetchStreams(provider), [provider])
  const [articles, setArticles] = useState([])
  const [loadingArticles, setLoadingArticles] = useState(true)
  const [articlesError, setArticlesError] = useState(null)
  const [selectedStream, setSelectedStream] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    setSelectedStream(null)
    setSearchText('')
    setQuery('')
  }, [provider])

  useEffect(() => {
    let mounted = true
    setLoadingArticles(true)
    setArticlesError(null)

    const doFetch = async () => {
      try {
        let data
        if (query) {
          data = await searchArticles(query, provider)
        } else {
          data = await fetchArticles({ provider, stream: selectedStream })
        }
        if (!mounted) return
        setArticles(data)
      } catch (e) {
        if (!mounted) return
        setArticlesError(e)
      } finally {
        if (!mounted) return
        setLoadingArticles(false)
      }
    }

    doFetch()
    return () => {
      mounted = false
    }
  }, [provider, selectedStream, query])

  const providerLabel = useMemo(() => provider?.replace(/[-_]/g, ' '), [provider])
  const { Icon, desc } = useMemo(() => getProviderMeta(provider), [provider])
  const theme = PROVIDER_THEMES[provider] || PROVIDER_THEMES.aws

  const streamBreakdown = useMemo(() => {
    const counts = {}
    articles.forEach((article) => {
      const s = article.stream || 'Unclassified'
      counts[s] = (counts[s] || 0) + 1
    })
    const total = articles.length || 1
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([stream, count]) => ({ stream, count, pct: Math.round((count / total) * 100) }))
  }, [articles])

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
        Unable to load provider details.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-10 shadow-[0_30px_80px_var(--shadow-color)]">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[var(--accent-20)] blur-[130px]" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--secondary)_10%,transparent)] blur-[120px]" />

        <div className="relative flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className={`flex h-20 w-20 items-center justify-center rounded-[26px] shadow-lg ${theme.iconWrap}`}>
              <Icon className="h-9 w-9" />
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Provider overview</div>
              <h1 className="mt-2 text-5xl font-bold tracking-tight text-[var(--text)]">{providerLabel}</h1>
              <p className="mt-3 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">{desc}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-[var(--glass)] px-8 py-6 backdrop-blur-xl">
            <div className="text-[var(--text-muted)] text-sm">Articles</div>
            <div className="text-2xl font-semibold text-[var(--text)]">{articles?.length ?? 0}</div>
            <div className="text-xs text-[var(--text-muted)]">
              {articles?.[0]?.published_at ? `Updated ${formatDate(articles[0].published_at)}` : 'Up to date'}
            </div>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap items-center gap-3">
          <div className="relative w-full max-w-lg">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]" />
            <InputText
              value={searchText}
              onChange={(e) => {
                const val = e.target.value
                setSearchText(val)
                if (!val.trim()) setQuery('')
              }}
              placeholder={`Search ${providerLabel}...`}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 pl-11 pr-10 text-[var(--text)]"
              onKeyDown={(e) => e.key === 'Enter' && setQuery(searchText.trim())}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchText('')
                  setQuery('')
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--text-muted)] hover:bg-[var(--glass)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Button
            label="Search"
            icon={<Search className="h-4 w-4" />}
            onClick={() => setQuery(searchText.trim())}
            className="h-12 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] px-6 text-base font-semibold"
            disabled={!searchText.trim()}
          />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <div className="flex items-center justify-between">
              <div className="text-[var(--text-secondary)] text-sm uppercase tracking-[0.24em]">Stream filter</div>
              <div className="text-[var(--text-muted)] text-sm">Showing {selectedStream ?? 'All'} articles</div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {streams?.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedStream((cur) => (cur === s ? null : s))}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    selectedStream === s
                      ? 'bg-[var(--primary)] text-white'
                      : 'bg-[var(--surface-elevated)] text-[var(--text-secondary)] hover:bg-[var(--hover-bg)]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <ArticleGrid articles={articles} />
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <div className="text-[var(--text-secondary)] text-sm uppercase tracking-[0.24em]">Provider insights</div>

            {streamBreakdown.length ? (
              <div className="mt-5 space-y-4">
                {streamBreakdown.map((item) => (
                  <div key={item.stream}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[var(--text)]">{item.stream}</span>
                      <span className="text-[var(--text-muted)]">{item.count}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface-elevated)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 text-[var(--text-secondary)]">
                Stream counts and quick metrics will appear here once articles load.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProviderPage