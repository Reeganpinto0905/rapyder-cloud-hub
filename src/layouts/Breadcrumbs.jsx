import { Link, useLocation } from 'react-router-dom'
import { Home, ChevronRight } from 'lucide-react'

const PROVIDER_LABELS = {
  aws: 'AWS',
  azure: 'Azure',
  gcp: 'Google Cloud',
  oci: 'Oracle Cloud',
}

const STREAM_LABELS = {
  all: 'All Streams',
  ai: 'AI & Machine Learning',
  cloud: 'Cloud & DevOps',
  security: 'Security',
  web: 'Web & Frontend',
  data: 'Data & Analytics',
}

function humanize(segment) {
  if (!segment) return ''
  return segment.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function buildCrumbs(pathname) {
  const parts = pathname.split('/').filter(Boolean)
  const crumbs = [{ label: 'Dashboard', to: '/' }]

  if (parts.length === 0) {
    return crumbs
  }

  if (parts[0] === 'provider') {
    const providerId = parts[1]
    crumbs.push({ label: 'Providers' })
    if (providerId) {
      crumbs.push({
        label: PROVIDER_LABELS[providerId] || humanize(providerId),
        to: `/provider/${providerId}`,
      })
    }
    if (parts[2] === 'stream' && parts[3]) {
      crumbs.push({
        label: STREAM_LABELS[parts[3]] || humanize(parts[3]),
        to: pathname,
      })
    }
  } else if (parts[0] === 'technology') {
    crumbs.push({ label: 'Technology Streams' })
    if (parts[1]) {
      crumbs.push({
        label: STREAM_LABELS[parts[1]] || humanize(parts[1]),
        to: pathname,
      })
    }
  } else if (parts[0] === 'article') {
    crumbs.push({ label: 'Article', to: pathname })
  } else if (parts[0] === 'bookmarks') {
    crumbs.push({ label: 'Bookmarks', to: pathname })
  } else {
    crumbs.push({ label: humanize(parts[0]), to: pathname })
  }

  return crumbs
}

function Breadcrumbs() {
  const location = useLocation()

  if (location.pathname === '/') {
    return null
  }

  const crumbs = buildCrumbs(location.pathname)

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-3 text-sm"
    >
      <Home className="h-3.5 w-3.5 text-[var(--text-muted)]" />
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1
        return (
          <span key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />}
            {crumb.to && !isLast ? (
              <Link
                to={crumb.to}
                className="text-[var(--text-secondary)] transition hover:text-[var(--primary)]"
              >
                {crumb.label}
              </Link>
            ) : (
              <span
                className={isLast ? 'font-semibold text-[var(--primary)]' : 'text-[var(--text-secondary)]'}
              >
                {crumb.label}
              </span>
            )}
          </span>
        )
      })}
    </nav>
  )
}

export default Breadcrumbs