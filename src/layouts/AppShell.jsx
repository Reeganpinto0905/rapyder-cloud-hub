import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Menu, ChevronLeft, Sun, Moon, LayoutDashboard } from 'lucide-react'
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
    className="group flex items-center gap-4 transition-all duration-300"
  >
    <div className="relative">
      <div className="absolute inset-0 rounded-2xl bg-[var(--accent-30)] blur-xl group-hover:bg-[var(--accent-40)] transition-all duration-300" />

      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[var(--accent-500)] via-[var(--accent-400)] to-[var(--accent-300)] shadow-xl shadow-[var(--accent-20)]">
        <Sparkles className="h-6 w-6 text-white" />
      </div>
    </div>

    <div className="leading-tight">
      <h1 className="text-xl font-bold tracking-tight text-[var(--text)]">
        Rapyder Cloud Hub
      </h1>

      <p className="text-xs font-medium uppercase tracking-[0.35em] text-[var(--text-muted)]">
        Multi-Cloud Reading Hub
      </p>
    </div>
  </Link>
)

  const end = (
  <div className="flex items-center gap-4">
    <div className="hidden xl:flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--glass)] backdrop-blur-xl px-5 py-3 shadow-lg">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--accent-20)] to-[var(--accent-10)]">
        <Sparkles className="h-5 w-5 text-[var(--accent-400)]" />
      </div>

      <div>
        <div className="text-sm font-semibold text-[var(--text)]">
          Live Feed
        </div>

        <div className="text-xs text-[var(--text-muted)]">
          4 Clouds Tracked
        </div>
      </div>
    </div>

    <button
      onClick={toggleTheme}
      className="
      flex h-12 w-12 items-center justify-center
      rounded-2xl
      border border-[var(--border)]
      bg-[var(--glass)]
      backdrop-blur-xl
      transition-all
      duration-300
      hover:scale-105
      hover:border-[var(--accent-40)]
      hover:bg-[var(--accent-10)]
      "
      aria-label="Toggle Light/Dark Theme"
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
    >
      {!isLight ? (
        <Sun className="h-5 w-5 text-yellow-300" />
      ) : (
        <Moon className="h-5 w-5 text-slate-700" />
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

    <div className="pointer-events-none fixed inset-0 -z-10 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:40px_40px]" />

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

  <section className="relative flex-1">

    {/* Floating Header */}

    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="
        glass-specular
        mb-8
        flex
        items-center
        justify-between
        rounded-[28px]
        border
        border-[var(--border)]
        bg-[var(--glass)]
        px-8
        py-6
        backdrop-blur-3xl
      "
    >
      <div>

        <p className="text-sm uppercase tracking-[0.35em] text-[var(--text-muted)]">
          Your Cloud Briefing
        </p>

        <h1 className="mt-2 bg-gradient-to-r from-[var(--text)] via-[var(--primary)] to-[var(--secondary)] bg-clip-text text-4xl font-bold tracking-tight text-transparent">
          Everything happening across your clouds
        </h1>

        <p className="mt-2 max-w-3xl text-[var(--text-secondary)]">
          Follow engineering blogs, product launches, and security updates from
          AWS, Azure, Google Cloud, and Oracle Cloud in one calm workspace.
        </p>

      </div>

      <div className="hidden xl:flex items-center gap-4">

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--glass)] px-6 py-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">
            Status
          </p>

          <p className="mt-1 flex items-center gap-2 font-semibold text-emerald-400">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Live
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--glass)] px-6 py-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">
            Providers
          </p>

          <p className="mt-1 text-2xl font-bold text-[var(--text)]">
            4
          </p>
        </div>

      </div>

    </motion.div>

    {/* Content */}

    <div
      className="
        relative
        overflow-hidden
        rounded-[var(--radius)]
        border
        border-[var(--border)]
        bg-[var(--surface)]
        p-8
        backdrop-blur-3xl
        shadow-[0_35px_100px_var(--shadow-color)]
      "
    >

      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-10)] via-transparent to-[var(--secondary)]/[0.03]" />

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