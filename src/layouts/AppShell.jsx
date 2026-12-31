import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, ChevronLeft, Sun, Moon, LayoutDashboard, Bookmark, Layers } from 'lucide-react'
import { useState } from 'react'
import Sidebar from './Sidebar'
import Breadcrumbs from './Breadcrumbs'
import ThemeCustomizer from '../components/ThemeCustomizer'
import { useThemeEngine } from '../theme/ThemeEngineContext'

function AppShell({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const { presetKey, selectPreset } = useThemeEngine()
  const isLight = presetKey === 'light-enterprise'
  const toggleTheme = () => selectPreset(isLight ? 'dark-enterprise' : 'light-enterprise')
  const location = useLocation()
  const isHome = location.pathname === '/'

  const start = (
  <Link
    to="/"
    className="group flex items-center gap-3.5 transition-all duration-200"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
      <Layers className="h-5 w-5" />
    </div>

    <div className="leading-tight">
      <h1 className="text-lg font-bold tracking-tight text-[var(--text)]">
        Rapyder Cloud Hub
      </h1>

      <p className="text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
        Multi-Cloud Reading Hub
      </p>
    </div>
  </Link>
)

  const end = (
  <div className="flex items-center gap-3">
    <NavLink
      to="/bookmarks"
      className={({ isActive }) =>
        `hidden sm:inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
          isActive
            ? 'border-[var(--primary)] bg-[var(--accent-10)] text-[var(--primary)]'
            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text)]'
        }`
      }
    >
      <Bookmark className="h-4 w-4" />
      Bookmarks
    </NavLink>

    <div className="hidden md:flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      </span>
      4 Clouds Live
    </div>

    <button
      onClick={toggleTheme}
      className="
      flex h-10 w-10 items-center justify-center
      rounded-xl
      border border-[var(--border)]
      bg-[var(--surface)]
      transition-all
      duration-200
      hover:border-[var(--border-hover)]
      hover:bg-[var(--hover-bg)]
      "
      aria-label="Toggle Light/Dark Theme"
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
    >
      {!isLight ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--text-secondary)]" />
      )}
    </button>
  </div>
)

  return (
  <div className="relative min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)]">

    {/* Ambient Animated Background */}

    <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_left,var(--accent-20),transparent_42%),radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--primary)_22%,transparent),transparent_40%),radial-gradient(ellipse_at_bottom_right,color-mix(in_srgb,var(--secondary)_18%,transparent),transparent_45%),linear-gradient(to_bottom,var(--bg),var(--bg))]" />
    <div className="animate-float-orb pointer-events-none fixed -top-24 left-[10%] -z-20 h-[440px] w-[440px] rounded-full bg-[var(--accent-20)] blur-[145px]" />
    <div className="animate-float-orb-reverse pointer-events-none fixed bottom-8 right-[6%] -z-20 h-[460px] w-[460px] rounded-full bg-[color-mix(in_srgb,var(--secondary)_20%,transparent)] blur-[155px]" />

    <div className="bg-dot-matrix pointer-events-none fixed inset-0 -z-10 opacity-45" />
    <div className="bg-noise-overlay pointer-events-none fixed inset-0 -z-10" />

    {/* HEADER */}

    <header className="sticky top-0 z-50 px-6 pt-5">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="
        glass-specular
        mx-auto
        flex
        max-w-[1700px]
        items-center
        justify-between
        rounded-[var(--radius)]
        border
        border-[var(--border)]
        bg-[var(--header-bg)]
        px-7
        py-4
        backdrop-blur-2xl
      "
      >
        <div className="flex items-center gap-5">

          <button
            onClick={() => setCollapsed(c => !c)}
            className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            border
            border-[var(--border)]
            bg-[var(--glass)]
            transition-all
            duration-300
            hover:scale-105
            hover:border-[var(--accent-40)]
            hover:bg-[var(--accent-10)]
          "
          >
            {collapsed ? (
              <Menu className="h-5 w-5 text-[var(--text)]" />
            ) : (
              <ChevronLeft className="h-5 w-5 text-[var(--text)]" />
            )}
          </button>

          {start}

          {!isHome && (
            <Link
              to="/"
              className="
                ml-2
                hidden
                items-center
                gap-2
                rounded-2xl
                border
                border-[var(--accent-30)]
                bg-[var(--accent-10)]
                px-4
                py-2.5
                text-sm
                font-semibold
                text-[var(--accent-300)]
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-[var(--accent-40)]
                hover:bg-[var(--accent-20)]
                hover:shadow-lg
                hover:shadow-[var(--accent-20)]
                sm:flex
              "
            >
              <LayoutDashboard className="h-4 w-4" />
              Back to Dashboard
            </Link>
          )}
        </div>

        {end}
      </motion.div>
    </header>

    {/* BODY */}

    <main className="relative mx-auto flex max-w-[1800px] gap-8 px-6 py-8">

  {/* Left Glow */}
  <div className="pointer-events-none absolute left-0 top-24 h-80 w-80 rounded-full bg-[var(--accent-10)] blur-[120px]" />

  {/* Right Glow */}
  <div className="pointer-events-none absolute right-0 bottom-20 h-80 w-80 rounded-full bg-[var(--secondary)]/10 blur-[140px]" />

  {/* Sidebar */}

  <aside
    className={`
      sticky
      top-28
      self-start
      transition-all
      duration-500
      ease-out
      ${collapsed ? "w-20" : "w-80"}
    `}
  >
    <div
      className="
        overflow-hidden
        rounded-[var(--radius)]
        border
        border-[var(--border)]
        bg-[var(--sidebar-bg)]
        backdrop-blur-3xl
        shadow-[0_30px_80px_var(--shadow-color)]
        transition-all
        duration-500
      "
    >
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
      />
    </div>
  </aside>

  {/* Main Content */}

  <section className="relative min-w-0 flex-1">

    {/* Content */}

    <div
      className="
        card-tactile
        relative
        overflow-hidden
        rounded-[var(--radius)]
        border
        border-[var(--border)]
        bg-[var(--surface)]
        p-7
        sm:p-8
      "
    >
      <div className="relative">
        <Breadcrumbs />
        {children}
      </div>

    </div>

  </section>

</main>

  <ThemeCustomizer />

  </div>
)
}

export default AppShell