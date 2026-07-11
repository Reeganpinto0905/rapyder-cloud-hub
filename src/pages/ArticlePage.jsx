import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ProgressSpinner } from 'primereact/progressspinner'
import { ArrowLeft, ExternalLink, Clock, Bookmark, Share2, Check } from 'lucide-react'
import { useAsync } from '../hooks/useAsync'
import { fetchArticleById, fetchArticles } from '../lib/api'
import { formatDate } from '../utils/date'
import { extractHeadings, injectAnchors, scrollToId } from '../utils/toc'
import { stripHtml } from '../utils/text'
import { useReadLinks, getArticleLinkKey } from '../hooks/useReadLinks'
import { useBookmarks } from '../hooks/useBookmarks'
import { AWSIcon, AzureIcon, GCPIcon, OCIIcon } from '../utils/providerIcons'
import ArticleGrid from '../components/ArticleGrid'

const PROVIDER_THEMES = {
  aws: {
    text: 'text-amber-300',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    iconWrap: 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-400/20',
    banner: 'from-amber-500/20 via-amber-500/5 to-transparent',
    button: 'from-amber-500 to-orange-500 text-white',
    progress: 'from-amber-400 to-orange-400',
  },
  azure: {
    text: 'text-sky-300',
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
    iconWrap: 'bg-sky-500/10 text-sky-300 ring-1 ring-sky-400/20',
    banner: 'from-sky-500/20 via-sky-500/5 to-transparent',
    button: 'from-sky-500 to-blue-600 text-white',
    progress: 'from-sky-400 to-cyan-400',
  },
  gcp: {
    text: 'text-yellow-200',
    badge: 'bg-yellow-400/10 text-yellow-200 border-yellow-400/20',
    iconWrap: 'bg-yellow-400/10 text-yellow-200 ring-1 ring-yellow-300/20',
    banner: 'from-yellow-400/20 via-yellow-400/5 to-transparent',
    button: 'from-yellow-400 to-amber-400 text-slate-900',
    progress: 'from-yellow-300 to-amber-300',
  },
  oci: {
    text: 'text-red-300',
    badge: 'bg-red-500/10 text-red-300 border-red-500/20',
    iconWrap: 'bg-red-500/10 text-red-300 ring-1 ring-red-400/20',
    banner: 'from-red-500/20 via-red-500/5 to-transparent',
    button: 'from-red-500 to-rose-600 text-white',
    progress: 'from-red-400 to-rose-400',
  },
  default: {
    text: 'text-sky-300',
    badge: 'bg-slate-500/10 text-slate-300 border-slate-500/20',
    iconWrap: 'bg-slate-500/10 text-slate-300 ring-1 ring-slate-400/20',
    banner: 'from-slate-500/20 via-slate-500/5 to-transparent',
    button: 'from-slate-600 to-slate-700 text-white',
    progress: 'from-sky-400 to-cyan-400',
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

function ArticlePage() {
  const { id } = useParams()
  const { data: article, loading, error } = useAsync(() => fetchArticleById(id), [id])
  const { markRead, isRead } = useReadLinks()
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const [progress, setProgress] = useState(0)
  const [copied, setCopied] = useState(false)
  const contentRef = useRef(null)

  const { data: relatedRaw } = useAsync(async () => {
    if (!article?.providerId && !article?.provider) return []
    return fetchArticles({ provider: article.providerId || article.provider, limit: 7 })
  }, [article?.providerId, article?.id])

  useEffect(() => {
    if (article) {
      markRead(getArticleLinkKey(article))
    }
  }, [article])

  useEffect(() => {
    function onScroll() {
      const el = contentRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      if (total <= 0) {
        setProgress(100)
        return
      }
      const scrolled = Math.min(Math.max(-rect.top, 0), total)
      setProgress(Math.round((scrolled / total) * 100))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [article])

  const processedContent = useMemo(() => {
    if (!article?.content) return ''
    return injectAnchors(article.content)
  }, [article])

  const headings = useMemo(() => extractHeadings(processedContent), [processedContent])
  const reading = useMemo(
    () => estimateReadingTime(article?.content || article?.summary || ''),
    [article]
  )

  const relatedArticles = useMemo(() => {
    if (!relatedRaw || !article) return []
    return relatedRaw.filter((a) => a.id !== article.id).slice(0, 3)
  }, [relatedRaw, article])

  function handleShare() {
    const url = window.location.href
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    }
  }

  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-700 bg-slate-950 p-14 text-center text-slate-400">
        <ProgressSpinner />
      </div>
    )
  }

  if (error || !article) {
    return (
      <div className="rounded-3xl border border-red-500 bg-slate-950 p-14 text-center text-red-300">
        Article not found.
      </div>
    )
  }

  const ProviderIcon = getIcon(article.provider || article.providerId)
  const date = new Date(article.published_at || article.published)
  const read = isRead(getArticleLinkKey(article))
  const bookmarked = isBookmarked(getArticleLinkKey(article))
  const theme = getTheme(article.provider || article.providerId)

  return (
    <div className="space-y-6">
      {/* Reading progress bar */}
      <div className="sticky top-0 z-10 -mx-8 -mt-8 h-1 bg-white/5">
        <div
          className={`h-full bg-gradient-to-r ${theme.progress} transition-[width] duration-150`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Top bar: back + actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/10"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
            {copied ? 'Link copied' : 'Share'}
          </button>
          <button
            type="button"
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
            onClick={() => toggleBookmark(article)}
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border backdrop-blur-md transition ${
              bookmarked
                ? 'border-sky-400/50 bg-sky-500/20 text-sky-300'
                : 'border-white/10 bg-white/5 text-slate-400 hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-sky-300'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
          <a
            href={article.link}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r ${theme.button} px-4 py-2.5 text-sm font-semibold shadow-lg transition hover:brightness-110`}
          >
            <ExternalLink className="h-4 w-4" />
            View original
          </a>
        </div>
      </div>

      {/* Hero banner */}
      <div className={`relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br ${theme.banner} bg-slate-950/60 p-10`}>
        <div className="absolute -right-10 -top-10 opacity-[0.08]">
          {ProviderIcon ? <ProviderIcon className="h-56 w-56" /> : null}
        </div>

        <div className="relative flex flex-wrap items-center gap-3">
          {ProviderIcon ? (
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${theme.iconWrap}`}>
              <ProviderIcon className="h-5 w-5" />
            </div>
          ) : null}
          <span className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${theme.badge}`}>
            {article.provider}
          </span>
          {article.stream ? (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-400">
              {article.stream}
            </span>
          ) : null}
          {read ? (
            <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Read
            </span>
          ) : null}
        </div>

        <h1 className="relative mt-5 max-w-3xl text-3xl font-bold leading-tight text-white xl:text-4xl">
          {article.title}
        </h1>

        <div className="relative mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <span>{isNaN(date) ? '' : formatDate(date)}</span>
          {reading ? (
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {reading}
            </span>
          ) : null}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
        {/* Article content */}
        <article ref={contentRef} className="min-w-0 rounded-[32px] border border-white/10 bg-slate-950/70 p-8 backdrop-blur-xl sm:p-10">
          {processedContent ? (
            <div
              className="article-content"
              dangerouslySetInnerHTML={{ __html: processedContent }}
            />
          ) : (
            <p className="text-slate-400">{stripHtml(article.summary)}</p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <a
              href={article.link}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r ${theme.button} px-5 py-3 text-sm font-semibold shadow-lg transition hover:brightness-110`}
            >
              <ExternalLink className="h-4 w-4" />
              Read the full article on {article.provider}
            </a>
          </div>
        </article>

        {/* Table of contents */}
        {headings.length > 0 && (
          <aside className="hidden lg:block">
            <div className="sticky top-8 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                On this page
              </div>
              <nav className="mt-4 space-y-1">
                {headings.map((heading) => (
                  <button
                    key={heading.id}
                    type="button"
                    onClick={() => scrollToId(heading.id)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm text-slate-400 transition hover:bg-white/5 ${theme.text} ${
                      heading.level === 'h3' ? 'pl-6 text-xs' : ''
                    }`}
                  >
                    {heading.text}
                  </button>
                ))}
              </nav>
            </div>
          </aside>
        )}
      </div>

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">More from {article.provider}</h2>
          <ArticleGrid articles={relatedArticles} />
        </section>
      )}
    </div>
  )
}

export default ArticlePage