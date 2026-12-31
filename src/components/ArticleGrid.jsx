import { motion } from 'framer-motion'
import { ExternalLink, Bookmark, Clock, Sparkles } from 'lucide-react'
import { AWSIcon, AzureIcon, GCPIcon, OCIIcon } from '../utils/providerIcons'
import { formatDate } from '../utils/date'
import { stripHtml } from '../utils/text'
import { useReadLinks, getArticleLinkKey } from '../hooks/useReadLinks'
import { useBookmarks } from '../hooks/useBookmarks'

// These stay as fixed brand colors on purpose — providers need to stay
// visually distinct from each other regardless of the app's white-label
// theme (see PROVIDER_THEMES note in ProviderPage.jsx / ArticlePage.jsx).
const PROVIDER_THEMES = {
  aws: {
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    iconWrap: 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-400/20',
    glow: 'group-hover:shadow-[0_25px_70px_-15px_rgba(245,158,11,0.35)] group-hover:border-amber-400/30',
    gradient: 'from-amber-500/[0.08] via-transparent to-transparent',
    button: 'from-amber-500 to-orange-500 text-white',
    dot: 'bg-amber-400',
  },
  azure: {
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
    iconWrap: 'bg-sky-500/10 text-sky-300 ring-1 ring-sky-400/20',
    glow: 'group-hover:shadow-[0_25px_70px_-15px_rgba(56,189,248,0.35)] group-hover:border-sky-400/30',
    gradient: 'from-sky-500/[0.08] via-transparent to-transparent',
    button: 'from-sky-500 to-blue-600 text-white',
    dot: 'bg-sky-400',
  },
  gcp: {
    badge: 'bg-yellow-400/10 text-yellow-200 border-yellow-400/20',
    iconWrap: 'bg-yellow-400/10 text-yellow-200 ring-1 ring-yellow-300/20',
    glow: 'group-hover:shadow-[0_25px_70px_-15px_rgba(250,204,21,0.35)] group-hover:border-yellow-300/30',
    gradient: 'from-yellow-400/[0.08] via-transparent to-transparent',
    button: 'from-yellow-400 to-amber-400 text-slate-900',
    dot: 'bg-yellow-300',
  },
  oci: {
    badge: 'bg-red-500/10 text-red-300 border-red-500/20',
    iconWrap: 'bg-red-500/10 text-red-300 ring-1 ring-red-400/20',
    glow: 'group-hover:shadow-[0_25px_70px_-15px_rgba(239,68,68,0.35)] group-hover:border-red-400/30',
    gradient: 'from-red-500/[0.08] via-transparent to-transparent',
    button: 'from-red-500 to-rose-600 text-white',
    dot: 'bg-red-400',
  },
  default: {
    badge: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
    iconWrap: 'bg-slate-500/10 text-slate-300 ring-1 ring-slate-400/20',
    glow: 'group-hover:shadow-[0_25px_70px_-15px_rgba(100,116,139,0.35)] group-hover:border-slate-400/30',
    gradient: 'from-slate-500/[0.06] via-transparent to-transparent',
    button: 'from-slate-600 to-slate-700 text-white',
    dot: 'bg-slate-400',
  },
}
PROVIDER_THEMES.google = PROVIDER_THEMES.gcp
PROVIDER_THEMES.oracle = PROVIDER_THEMES.oci

function getTheme(provider) {
  const id = (provider || '').toLowerCase()
  const key = Object.keys(PROVIDER_THEMES).find((k) => k !== 'default' && id.includes(k))
  return PROVIDER_THEMES[key] || PROVIDER_THEMES.default
}

function getIcon(provider) {
  const id = (provider || '').toLowerCase()
  if (id.includes('aws')) return AWSIcon
  if (id.includes('azure')) return AzureIcon
  if (id.includes('gcp') || id.includes('google')) return GCPIcon
  if (id.includes('oci') || id.includes('oracle')) return OCIIcon
  return null
}

function estimateReadingTime(text) {
  if (!text) return null
  const words = text.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / 200))
  return `${minutes} min read`
}

function isRecent(date) {
  if (isNaN(date)) return false
  const hours = (Date.now() - date.getTime()) / (1000 * 60 * 60)
  return hours >= 0 && hours <= 48
}

function ArticleGrid({ articles }) {
  const { markRead, isRead } = useReadLinks()
  const { isBookmarked, toggleBookmark } = useBookmarks()

  if (!articles?.length) {
    return (
      <div className="rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-20 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent-10)] text-4xl">
          📄
        </div>
        <h3 className="mt-6 text-2xl font-bold text-[var(--text)]">
          No Articles Available
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-[var(--text-secondary)]">
          Refresh your cloud feeds to load the latest official announcements,
          blogs and product updates.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {articles.map((article, index) => {
        const date = new Date(article.published_at || article.published)
        const content = article.content || article.summary || article.description || ''
        const reading = estimateReadingTime(content)
        const image = article.image || (article.enclosure && article.enclosure.url) || article.cover || null
        const ProviderIcon = getIcon(article.provider || article.providerId)
        const theme = getTheme(article.provider || article.providerId)
        const read = isRead(getArticleLinkKey(article))
        const bookmarked = isBookmarked(getArticleLinkKey(article))
        const fresh = isRecent(date)

        return (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, delay: Math.min(index * 0.045, 0.36), ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className={`
              group
              relative
              flex
              h-full
              flex-col
              overflow-hidden
              rounded-3xl
              border
              border-[var(--border)]
              bg-gradient-to-br
              ${theme.gradient}
              bg-[var(--surface)]
              glass-specular
              backdrop-blur-xl
              transition-colors
              duration-300
              ${theme.glow}
            `}
          >
            {/* Specular sheen sweep on hover */}
            <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />

            {/* Bookmark — floating corner button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.84 }}
              whileHover={{ scale: 1.12 }}
              aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
              onClick={() => toggleBookmark(article)}
              className={`
                absolute
                right-4
                top-4
                z-10
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                border
                backdrop-blur-md
                transition-colors
                duration-300
                ${bookmarked
                  ? 'border-[var(--accent-40)] bg-[var(--accent-20)] text-[var(--accent-300)] shadow-md shadow-[var(--accent-20)]'
                  : 'border-[var(--border)] bg-[var(--surface)]/70 text-[var(--text-muted)] hover:border-[var(--accent-40)] hover:bg-[var(--accent-20)] hover:text-[var(--accent-300)]'
                }
              `}
            >
              <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} />
            </motion.button>

            {image ? (
              <div className="relative overflow-hidden">
                <img
                  src={image}
                  alt="cover"
                  className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)]/10 to-transparent" />
              </div>
            ) : (
              <div className={`h-1.5 w-full bg-gradient-to-r ${theme.button}`} />
            )}

            <div className="flex flex-1 flex-col gap-4 p-6">
              {/* Header row: provider + stream + freshness */}
              <div className="flex flex-wrap items-center gap-2">
                {ProviderIcon ? (
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${theme.iconWrap}`}>
                    <ProviderIcon className="h-4 w-4" />
                  </div>
                ) : null}
                <span className={`rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${theme.badge}`}>
                  {article.provider}
                </span>
                {article.stream ? (
                  <span className="hidden rounded-full border border-[var(--border)] bg-[var(--glass)] px-2.5 py-1 text-[10px] font-medium text-[var(--text-muted)] sm:inline">
                    {article.stream}
                  </span>
                ) : null}
                {fresh ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[color-mix(in_srgb,var(--success)_12%,transparent)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[var(--success)]">
                    <Sparkles className="h-2.5 w-2.5" />
                    New
                  </span>
                ) : null}
              </div>

              {/* Title + summary */}
              <div className="flex-1">
                <h3 className={`text-base font-bold leading-snug tracking-tight ${read ? 'text-[var(--text-muted)]' : 'text-[var(--text)]'}`}>
                  {article.title}
                </h3>
                <p className={`mt-2 line-clamp-2 text-sm leading-relaxed ${read ? 'text-[var(--text-muted)]' : 'text-[var(--text-secondary)]'}`}>
                  {stripHtml(article.summary ?? article.description)}
                </p>
              </div>

              {/* Meta row */}
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span>{isNaN(date) ? '' : formatDate(date)}</span>
                {reading ? (
                  <>
                    <span className={`h-1 w-1 rounded-full ${theme.dot}`} />
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {reading}
                    </span>
                  </>
                ) : null}
                {read ? (
                  <>
                    <span className="h-1 w-1 rounded-full bg-[var(--border)]" />
                    <span className="font-semibold uppercase tracking-wide text-[var(--text-muted)]">Read</span>
                  </>
                ) : null}
              </div>

              {/* CTA */}
              <a
                href={article.link}
                target="_blank"
                rel="noreferrer"
                onClick={() => markRead(getArticleLinkKey(article))}
                className={`
                  inline-flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  font-semibold
                  transition-all
                  duration-300
                  ${read
                    ? 'border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-secondary)]'
                    : `bg-gradient-to-r ${theme.button} shadow-lg hover:shadow-xl hover:brightness-110`
                  }
                `}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {read ? 'Read again' : 'Open article'}
              </a>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

export default ArticleGrid