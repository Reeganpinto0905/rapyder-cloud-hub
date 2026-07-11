import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'rapyder-accent-color'
const DEFAULT_ACCENT = '#0ea5e9' // sky-500, matches original design

export const ACCENT_PRESETS = [
  { name: 'Sky', value: '#0ea5e9' },
  { name: 'Violet', value: '#8b5cf6' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Fuchsia', value: '#d946ef' },
  { name: 'Lime', value: '#84cc16' },
  { name: 'Indigo', value: '#6366f1' },
]

function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean
  const num = parseInt(full, 16)
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  }
}

function rgba(hex, alpha) {
  const { r, g, b } = hexToRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function lighten(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const mix = (channel) => Math.round(channel + (255 - channel) * amount)
  const toHex = (n) => n.toString(16).padStart(2, '0')
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`
}

function isValidHex(value) {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)
}

function applyAccent(hex) {
  const root = document.documentElement
  root.style.setProperty('--accent-500', hex)
  root.style.setProperty('--accent-400', lighten(hex, 0.18))
  root.style.setProperty('--accent-300', lighten(hex, 0.4))
  root.style.setProperty('--accent-10', rgba(hex, 0.1))
  root.style.setProperty('--accent-15', rgba(hex, 0.15))
  root.style.setProperty('--accent-20', rgba(hex, 0.2))
  root.style.setProperty('--accent-30', rgba(hex, 0.3))
  root.style.setProperty('--accent-40', rgba(hex, 0.4))
}

export function useAccentTheme() {
  const [accent, setAccentState] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_ACCENT
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_ACCENT
  })

  useEffect(() => {
    if (isValidHex(accent)) {
      applyAccent(accent)
      localStorage.setItem(STORAGE_KEY, accent)
    }
  }, [accent])

  const setAccent = useCallback((hex) => {
    if (isValidHex(hex)) {
      setAccentState(hex)
    }
  }, [])

  const resetAccent = useCallback(() => {
    setAccentState(DEFAULT_ACCENT)
  }, [])

  return { accent, setAccent, resetAccent, isValidHex }
}