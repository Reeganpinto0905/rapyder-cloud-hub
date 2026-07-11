import { useMemo, useState } from 'react'
import { Button } from 'primereact/button'
import { InputText } from 'primereact/inputtext'
import { Card } from 'primereact/card'
import { ProgressSpinner } from 'primereact/progressspinner'
import { RefreshCw, Search, Globe2, Cpu, Truck, ShieldCheck, HardDrive, ArrowRight } from 'lucide-react'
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
  'AI & Machine Learning': Cpu,
  Migration: Truck,
  Security: ShieldCheck,
  Storage: HardDrive,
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
        <Card className="rounded-[var(--radius)] bg-[var(--surface)]/95 border border-[var(--border)] shadow-[0_24px_48px_var(--shadow-color)] p-8">
          <div className="flex flex-col gap-7">
            <div className="max-w-2xl">
              <div className="inline-flex w-fit items-center rounded-full border border-[var(--accent-30)] bg-[var(--accent-10)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--accent-300)]">
                Enterprise Cloud Platform
              </div>
              <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-tight tracking-tight text-[var(--text)]">
                Enterprise RSS intelligence
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--text-secondary)]">
                Monitor curated tech, cloud, and product feeds from trusted publishers. Discover,
                bookmark, and review stories through one premium portal.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <div className="rounded-full border border-[color-mix(in_srgb,var(--success)_25%,transparent)] bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-4 py-2 text-sm font-medium text-[var(--success)]">
                  ● Live RSS Monitoring
                </div>

                <div className="rounded-full border border-[var(--accent-30)] bg-[var(--accent-10)] px-4 py-2 text-sm font-medium text-[var(--accent-300)]">
                  AWS • Azure • GCP • OCI
                </div>

                <div className="rounded-full border border-[color-mix(in_srgb,var(--secondary)_25%,transparent)] bg-[color-mix(in_srgb,var(--secondary)_12%,transparent)] px-4 py-2 text-sm font-medium text-[var(--secondary)]">
                  Enterprise Knowledge Portal
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1.5fr_auto]">
              <div className="relative w-full">
                <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]" />
                <InputText
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search knowledge across all providers"
                  className="w-full rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-4 pl-14 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)]"
                />
              </div>
              <Button
                label="Search"
                icon={<Search className="h-4 w-4" />}
                onClick={handleSearch}
                loading={isSearching}
                className="h-14 rounded-full bg-[var(--primary)] px-6 text-base font-semibold text-white hover:bg-[var(--primary-hover)]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[calc(var(--radius)_-_4px)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 text-[var(--text)] shadow-sm">
                <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Providers</div>
                <div className="mt-4 text-4xl font-bold">{providers?.length ?? '—'}</div>
              </div>
              <div className="rounded-[calc(var(--radius)_-_4px)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 text-[var(--text)] shadow-sm">
                <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Streams</div>
                <div className="mt-4 text-4xl font-bold">
                  {providers?.reduce((sum, pv) => sum + pv.streams.length, 0) ?? '—'}
                </div>
              </div>
              <div className="rounded-[calc(var(--radius)_-_4px)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 text-[var(--text)] shadow-sm">
                <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Top stories</div>
                <div className="mt-4 text-4xl font-bold">{featuredArticles?.length ?? '—'}</div>
              </div>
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

        <Card className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-10 shadow-[0_30px_80px_var(--shadow-color)]">
          <div className="space-y-6">
            <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[var(--accent-20)] blur-[120px]" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--secondary)_10%,transparent)] blur-[120px]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />

            <div className="relative flex flex-col gap-8">
              <div className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">Quick actions</div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-2xl font-semibold text-[var(--text)]">Refresh feeds</div>
                  <div className="text-[var(--text-secondary)]">Pull the latest articles into your hub.</div>
                </div>
                <Button
                  label="Refresh"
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
              Refresh to pull the latest RSS updates into memory and discover new stories.
            </div>
          </div>
        </Card>
      </div>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] shadow-lg shadow-[var(--shadow-color)]">
              <i className="pi pi-sitemap text-white text-xl"></i>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--text)]">Explore Technology Streams</h2>
              <p className="text-[var(--text-secondary)]">Browse official cloud knowledge grouped by technology.</p>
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
                    hover:shadow-lg
                    hover:shadow-[var(--shadow-color)]
                    ${isAll
                      ? 'border-[var(--accent-30)] bg-[var(--accent-10)] hover:border-[var(--accent-40)] hover:bg-[var(--accent-15)]'
                      : 'border-[var(--border)] bg-[var(--glass)] hover:border-[var(--border-hover)] hover:bg-[var(--hover-bg)]'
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
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-[var(--text)]">Featured stories</h2>
            <div className="text-[var(--text-secondary)]">Curated from active cloud knowledge feeds.</div>
          </div>
        </div>

        {loadingArticles || loadingProviders ? (
          <div className="flex items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-12">
            <ProgressSpinner />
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