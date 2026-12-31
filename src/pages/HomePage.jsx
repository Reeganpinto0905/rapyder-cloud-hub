import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Card } from 'primereact/card'
import { RefreshCw, Search, Globe2, Cpu, Cloud, ShieldCheck, Database, ArrowRight, X, Bookmark } from 'lucide-react'
import { fetchProviders, fetchArticles, refreshFeeds, searchArticles } from '../lib/api'
import { useAsync } from '../hooks/useAsync'
import ArticleGrid from '../components/ArticleGrid'
import { Link } from 'react-router-dom'

const STREAM_LABELS = {
  all: 'All Streams',
  ai: 'AI & Machine Learning',
  cloud: 'Cloud & DevOps',
  security: 'Security',
  web: 'Web & Frontend',
  data: 'Data & Analytics',
}

const STREAM_ICONS = {
  all: Globe2,
  ai: Cpu,
  cloud: Cloud,
  security: ShieldCheck,
  data: Database,
  web: Globe2,
}

function HomePage() {
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState(null)

  const [refreshKey, setRefreshKey] = useState(0)
  const { data: providers, loading: loadingProviders } = useAsync(fetchProviders, [])
  const {
    data: featuredArticles,
    loading: loadingArticles,
    error: articlesError,
  } = useAsync(() => fetchArticles({ limit: 12 }), [refreshKey])

  const providersSummary = useMemo(() => {
    if (!providers) return []
    return providers.map((provider) => ({ label: provider.name, value: provider.articleCount ?? 0 }))
  }, [providers])

  const technologyStreams = useMemo(() => {
    if (!providers) return []
    const streams = new Set(['all'])
    providers.forEach((provider) => {
      provider.streams?.forEach((stream) => streams.add(stream))
    })
    return Array.from(streams)
      .sort((a, b) => {
        if (a === 'all') return -1
        if (b === 'all') return 1
        return a.localeCompare(b)
      })
      .map((stream) => ({
        id: stream,
        label: STREAM_LABELS[stream] || stream.replace(/[-_]/g, ' '),
      }))
  }, [providers])

  async function handleRefresh() {
    setIsSearching(true)
    await refreshFeeds()
    setRefreshKey((current) => current + 1)
    setIsSearching(false)
  }

  async function handleSearch() {
    if (!query.trim()) return
    setIsSearching(true)
    const results = await searchArticles(query.trim())
    setSearchResults(results)
    setIsSearching(false)
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
        <Card className="glass-specular h-full rounded-[var(--radius)] bg-[var(--surface)]/95 border border-[var(--border)] p-8">
          <div className="flex flex-col gap-7">
            <div className="max-w-2xl">
              <div className="inline-flex w-fit items-center rounded-full border border-[var(--accent-30)] bg-[var(--accent-10)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--accent-300)]">
                Daily Cloud Digest
              </div>
              <h1 className="mt-6 max-w-4xl bg-gradient-to-r from-[var(--text)] via-[var(--primary)] to-[var(--secondary)] bg-clip-text text-5xl font-bold leading-tight tracking-tight text-transparent">
                Stay ahead of every cloud update
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
                Discover practical engineering guides, architecture patterns, and product
                releases from trusted cloud teams — all in one place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--success)_25%,transparent)] bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-4 py-2 text-sm font-medium text-[var(--success)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
                  </span>
                  Freshly Curated
                </div>

                <div className="rounded-full border border-[var(--accent-30)] bg-[var(--accent-10)] px-4 py-2 text-sm font-medium text-[var(--accent-300)]">
                  AWS • Azure • GCP • OCI
                </div>

                <Link
                  to="/bookmarks"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--secondary)_25%,transparent)] bg-[color-mix(in_srgb,var(--secondary)_12%,transparent)] px-4 py-2 text-sm font-medium text-[var(--secondary)] transition-all hover:brightness-110"
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  Saved Stories
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1.5fr_auto]">
              <div className="relative w-full">
                <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]" />
                <InputText
                  value={query}
                  onChange={(e) => {
                    const val = e.target.value
                    setQuery(val)
                    if (!val.trim()) setSearchResults(null)
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Search topics, services, or clouds (e.g. Kubernetes, Bedrock, IAM)..."
                  className="w-full rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 pl-14 pr-12 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] transition-all duration-200"
                />
                {searchResults && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setQuery('')
                      setSearchResults(null)
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--text-muted)] hover:bg-[var(--glass)] hover:text-[var(--text)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <Button
                label="Search"
                icon={<Search className="h-4 w-4" />}
                onClick={handleSearch}
                loading={isSearching}
                className="h-14 rounded-full bg-[var(--primary)] px-6 text-base font-semibold text-white transition-transform duration-200 hover:scale-[1.02] hover:bg-[var(--primary-hover)]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <motion.div
                whileHover={{ y: -3 }}
                className="card-tactile relative overflow-hidden rounded-[calc(var(--radius)_-_4px)] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] hover:border-[var(--border-hover)]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[var(--primary)] to-transparent opacity-70" />
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Providers</div>
                  <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                </div>
                <div className="mt-3 text-4xl font-bold tracking-tight">{providers?.length ?? '—'}</div>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="card-tactile relative overflow-hidden rounded-[calc(var(--radius)_-_4px)] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] hover:border-[var(--border-hover)]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[var(--secondary)] to-transparent opacity-70" />
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Topics</div>
                  <span className="h-2 w-2 rounded-full bg-[var(--secondary)]" />
                </div>
                <div className="mt-3 text-4xl font-bold tracking-tight">
                  {providers?.reduce((sum, pv) => sum + pv.streams.length, 0) ?? '—'}
                </div>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="card-tactile relative overflow-hidden rounded-[calc(var(--radius)_-_4px)] border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--text)] hover:border-[var(--border-hover)]"
              >
                <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[var(--success)] to-transparent opacity-70" />
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Top stories</div>
                  <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
                </div>
                <div className="mt-3 text-4xl font-bold tracking-tight">{featuredArticles?.length ?? '—'}</div>
              </motion.div>
            </div>

            <div className="flex flex-wrap gap-2">
              {providersSummary.map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text)]"
                >
                  {item.value > 0 ? `${item.label}: ${item.value}` : item.label}
                </span>
              ))}
            </div>
          </div>
        </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
        <Card className="glass-specular relative h-full overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-10">
          <div className="space-y-6">
            <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[var(--accent-20)] blur-[120px]" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--secondary)_10%,transparent)] blur-[120px]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />

            <div className="relative flex flex-col gap-8">
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Feed Controls</div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-2xl font-semibold text-[var(--text)]">Sync latest stories</div>
                  <div className="text-[var(--text-secondary)]">Check for newly published cloud posts and updates.</div>
                </div>
                <Button
                  label="Sync"
                  icon={<RefreshCw className="h-4 w-4" />}
                  onClick={handleRefresh}
                  loading={isSearching}
                  className="
                    h-[54px]
                    rounded-2xl
                    bg-gradient-to-r
                    from-[var(--primary)]
                    to-[var(--accent)]
                    px-6
                    font-semibold
                    text-white
                    shadow-lg
                    shadow-[var(--shadow-color)]
                    transition-all
                    duration-300
                    hover:scale-[1.03]
                    hover:brightness-110
                  "
                />
              </div>
            </div>
            <div className="relative rounded-[calc(var(--radius)_-_4px)] bg-[var(--surface-elevated)] p-6 text-[var(--text-secondary)] shadow-sm">
              Tip: Pick a topic below to filter across all four clouds, or search above to jump straight to any service.
            </div>
          </div>
        </Card>
        </motion.div>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] shadow-lg shadow-[var(--shadow-color)]">
              <i className="pi pi-sitemap text-white text-xl"></i>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--text)]">Browse by Topic</h2>
              <p className="text-[var(--text-secondary)]">Jump into what matters most to your team right now.</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--glass)] px-5 py-3">
            <div className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">Streams</div>
            <div className="text-2xl font-bold text-[var(--text)]">{technologyStreams.length}</div>
          </div>
        </div>

        <div className="rounded-[calc(var(--radius)_+_2px)] border border-[var(--border)] bg-[var(--glass)] backdrop-blur-3xl p-6 shadow-[0_20px_70px_var(--shadow-color)]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {technologyStreams.map((stream) => {
              const StreamIcon = STREAM_ICONS[stream.label] || STREAM_ICONS[stream.id] || Globe2
              const isAll = stream.id === 'all'

              return (
                <Link
                  key={stream.id}
                  to={`/technology/${encodeURIComponent(stream.id)}`}
                  className={`
                    card-tactile
                    group
                    relative
                    flex
                    flex-col
                    gap-4
                    rounded-2xl
                    border
                    px-5
                    py-5
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    ${isAll
                      ? 'border-[var(--accent-30)] bg-[var(--accent-10)] hover:border-[var(--accent-40)] hover:bg-[var(--accent-15)]'
                      : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-hover)] hover:bg-[var(--hover-bg)]'
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`
                        flex h-11 w-11 items-center justify-center rounded-xl
                        transition-colors duration-300
                        group-hover:bg-[var(--accent-20)] group-hover:text-[var(--accent-300)]
                        ${isAll ? 'bg-[var(--accent-20)] text-[var(--accent-300)]' : 'bg-[var(--glass)] text-[var(--text-secondary)]'}
                      `}
                    >
                      <StreamIcon className="h-5 w-5" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--accent-300)]" />
                  </div>

                  <div>
                    <div className="font-semibold text-[var(--text)]">{stream.label}</div>
                    <div className="mt-1 text-xs text-[var(--text-muted)]">Explore articles</div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[var(--text)]">
              {searchResults ? `Search results (${searchResults.length})` : 'Latest from the Cloud'}
            </h2>
            <div className="text-[var(--text-secondary)]">
              {searchResults
                ? `Showing matches for "${query}"`
                : 'Hand-picked engineering posts, releases, and security advisories.'}
            </div>
          </div>
          {searchResults && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSearchResults(null)
              }}
              className="rounded-full border border-[var(--border)] bg-[var(--glass)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent-40)] hover:text-[var(--text)]"
            >
              Clear search
            </button>
          )}
        </div>

        {loadingArticles || loadingProviders ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="skeleton-shimmer flex h-72 flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-[var(--surface-elevated)]" />
                    <div className="h-5 w-20 rounded-full bg-[var(--surface-elevated)]" />
                  </div>
                  <div className="h-5 w-4/5 rounded-lg bg-[var(--surface-elevated)]" />
                  <div className="h-4 w-full rounded-lg bg-[var(--surface-elevated)]" />
                  <div className="h-4 w-2/3 rounded-lg bg-[var(--surface-elevated)]" />
                </div>
                <div className="h-11 w-full rounded-xl bg-[var(--surface-elevated)]" />
              </div>
            ))}
          </div>
        ) : articlesError ? (
          <div className="rounded-3xl border border-[color-mix(in_srgb,var(--danger)_50%,transparent)] bg-[var(--surface)] p-8 text-[var(--danger)]">
            Failed to load stories.
          </div>
        ) : (
          <ArticleGrid articles={searchResults ?? featuredArticles ?? []} />
        )}
      </section>
    </div>
  )
}

export default HomePage