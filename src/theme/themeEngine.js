// ---- Color math -----------------------------------------------------

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  const num = parseInt(full, 16)
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 }
}

function toHex(n) {
  return Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')
}

export function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function lighten(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const mix = (c) => c + (255 - c) * amount
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`
}

export function darken(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const mix = (c) => c * (1 - amount)
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`
}

export function mix(hexA, hexB, amount) {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  const m = (x, y) => x + (y - x) * amount
  return `#${toHex(m(a.r, b.r))}${toHex(m(a.g, b.g))}${toHex(m(a.b, b.b))}`
}

export function luminance(hex) {
  const { r, g, b } = hexToRgb(hex)
  // Perceived brightness (simple, fast approximation — good enough for
  // deciding "is this background dark or light" without a full WCAG calc)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

export function isValidHex(value) {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)
}

// ---- Theme engine -----------------------------------------------------
//
// A "seed" is the small set of brand colors a preset (or a user via the
// custom builder) actually has to specify. Everything else — surfaces,
// borders, hover states, glass panels, text hierarchy, shadows — is
// mathematically derived from these seeds. This is what makes adding a
// new brand theme a ~10-line preset object instead of touching dozens
// of component files.

export const DEFAULT_SEED = {
  bg: '#f4f7fb',
  surface: '#ffffff',
  text: '#0f172a',
  primary: '#2563eb',
  secondary: '#0284c7',
  accent: '#2563eb',
  success: '#059669',
  warning: '#d97706',
  danger: '#dc2626',
  info: '#0284c7',
  radius: 20,
  glass: 0.45,
  blur: 18,
  shadowIntensity: 0.18,
}

export function generateThemeVars(seedInput) {
  const seed = { ...DEFAULT_SEED, ...seedInput }
  const isDark = luminance(seed.bg) < 0.5

  const textSecondary = mix(seed.text, seed.bg, 0.38)
  const textMuted = mix(seed.text, seed.bg, 0.58)

  const surfaceElevated = isDark ? lighten(seed.surface, 0.07) : darken(seed.surface, 0.04)
  const sidebarBg = rgba(seed.surface, isDark ? 0.55 : 0.92)
  const headerBg = rgba(seed.surface, isDark ? 0.5 : 0.9)

  const borderBase = isDark ? '#ffffff' : '#000000'
  const glassBase = isDark ? '#ffffff' : '#000000'

  const shadowAlpha = 0.15 + seed.shadowIntensity * 0.35

  return {
    '--bg': seed.bg,
    '--surface': seed.surface,
    '--surface-elevated': surfaceElevated,
    '--sidebar-bg': sidebarBg,
    '--header-bg': headerBg,
    '--footer-bg': headerBg,

    '--text': seed.text,
    '--text-secondary': textSecondary,
    '--text-muted': textMuted,

    '--primary': seed.primary,
    '--primary-hover': isDark ? lighten(seed.primary, 0.12) : darken(seed.primary, 0.12),
    '--secondary': seed.secondary,
    '--accent': seed.accent,
    '--link': seed.accent,

    '--success': seed.success,
    '--warning': seed.warning,
    '--danger': seed.danger,
    '--info': seed.info,

    '--border': rgba(borderBase, isDark ? 0.1 : 0.12),
    '--border-hover': rgba(seed.accent, 0.35),
    '--border-focus': rgba(seed.accent, 0.6),

    '--shadow-color': rgba('#000000', shadowAlpha),
    '--glass': rgba(glassBase, 0.04 + seed.glass * 0.06),
    '--glass-blur': `${seed.blur}px`,
    '--radius': `${seed.radius}px`,
    '--hover-bg': rgba(seed.accent, 0.08),
    '--active-bg': rgba(seed.accent, 0.14),
    '--selected-bg': rgba(seed.accent, 0.18),

    // Backward-compatible aliases (already consumed by earlier-migrated
    // components) so nothing regresses while the rest of the app is
    // migrated to the full token set.
    '--accent-500': seed.accent,
    '--accent-400': lighten(seed.accent, 0.18),
    '--accent-300': lighten(seed.accent, 0.4),
    '--accent-10': rgba(seed.accent, 0.1),
    '--accent-15': rgba(seed.accent, 0.15),
    '--accent-20': rgba(seed.accent, 0.2),
    '--accent-30': rgba(seed.accent, 0.3),
    '--accent-40': rgba(seed.accent, 0.4),
  }
}

export function applyThemeVars(vars) {
  const root = document.documentElement
  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })
}