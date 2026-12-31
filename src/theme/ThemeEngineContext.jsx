import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { generateThemeVars, applyThemeVars, DEFAULT_SEED } from './themeEngine'
import { THEME_PRESETS, getPresetByKey } from './presets'

const STORAGE_KEY = 'rapyder-theme-engine-v2'
const ThemeEngineContext = createContext(null)

function loadStoredTheme() {
  if (typeof window === 'undefined') return { presetKey: 'light-enterprise', seed: DEFAULT_SEED }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { presetKey: 'light-enterprise', seed: DEFAULT_SEED }
    const parsed = JSON.parse(raw)
    if (parsed.presetKey && parsed.presetKey !== 'custom') {
      const preset = getPresetByKey(parsed.presetKey)
      return { presetKey: preset.key, seed: preset.seed }
    }
    return {
      presetKey: parsed.presetKey || 'custom',
      seed: { ...DEFAULT_SEED, ...parsed.seed },
    }
  } catch {
    return { presetKey: 'light-enterprise', seed: DEFAULT_SEED }
  }
}

export function ThemeEngineProvider({ children }) {
  const [{ presetKey, seed }, setState] = useState(loadStoredTheme)

  useEffect(() => {
    applyThemeVars(generateThemeVars(seed))
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ presetKey, seed }))
  }, [presetKey, seed])

  const selectPreset = useCallback((key) => {
    const preset = getPresetByKey(key)
    setState({ presetKey: preset.key, seed: preset.seed })
  }, [])

  const updateSeed = useCallback((partialSeed) => {
    setState((current) => ({
      presetKey: 'custom',
      seed: { ...current.seed, ...partialSeed },
    }))
  }, [])

  const resetToDefault = useCallback(() => {
    setState({ presetKey: 'light-enterprise', seed: DEFAULT_SEED })
  }, [])

  const value = useMemo(
    () => ({
      presetKey,
      seed,
      presets: THEME_PRESETS,
      selectPreset,
      updateSeed,
      resetToDefault,
    }),
    [presetKey, seed, selectPreset, updateSeed, resetToDefault]
  )

  return <ThemeEngineContext.Provider value={value}>{children}</ThemeEngineContext.Provider>
}

export function useThemeEngine() {
  const ctx = useContext(ThemeEngineContext)
  if (!ctx) {
    throw new Error('useThemeEngine must be used within a ThemeEngineProvider')
  }
  return ctx
}