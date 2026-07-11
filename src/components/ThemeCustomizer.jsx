import { useState } from 'react'
import { Palette, X, RotateCcw, Check, Sliders } from 'lucide-react'
import { useThemeEngine } from '../theme/ThemeEngineContext'
import { isValidHex } from '../theme/themeEngine'

const SEED_COLOR_FIELDS = [
  { key: 'primary', label: 'Brand / Primary' },
  { key: 'accent', label: 'Accent' },
  { key: 'secondary', label: 'Secondary' },
  { key: 'bg', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'text', label: 'Text' },
]

function ColorField({ label, value, onChange }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
      <span className="text-xs font-medium text-slate-400">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type="color"
          value={isValidHex(value) ? value : '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="h-7 w-7 cursor-pointer rounded-md border border-white/10 bg-transparent p-0"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-20 rounded-lg border border-white/10 bg-slate-950/50 px-2 py-1 text-xs text-white"
        />
      </span>
    </label>
  )
}

function SliderField({ label, value, min, max, step = 1, unit = '', onChange }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
      <div className="flex items-center justify-between text-xs font-medium text-slate-400">
        <span>{label}</span>
        <span className="text-slate-300">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[var(--accent-500)]"
      />
    </div>
  )
}

function ThemeCustomizer() {
  const { presetKey, seed, presets, selectPreset, updateSeed, resetToDefault } = useThemeEngine()
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('presets') // 'presets' | 'custom'

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 max-h-[75vh] w-96 overflow-y-auto custom-scrollbar rounded-3xl border border-white/10 bg-slate-950/95 p-5 shadow-[0_30px_80px_rgba(0,0,0,.5)] backdrop-blur-2xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                White-label theming
              </div>
              <h3 className="mt-1 text-lg font-bold text-white">Theme Engine</h3>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="mt-4 flex gap-2 rounded-xl border border-white/10 bg-white/5 p-1">
            <button
              type="button"
              onClick={() => setTab('presets')}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                tab === 'presets' ? 'bg-[var(--accent-15)] text-[var(--accent-300)]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Brand presets
            </button>
            <button
              type="button"
              onClick={() => setTab('custom')}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                tab === 'custom' ? 'bg-[var(--accent-15)] text-[var(--accent-300)]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Custom builder
            </button>
          </div>

          {tab === 'presets' ? (
            <div className="mt-4 grid grid-cols-2 gap-3">
              {presets.map((preset) => (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => selectPreset(preset.key)}
                  className={`flex flex-col gap-2 rounded-2xl border p-3 text-left transition ${
                    presetKey === preset.key
                      ? 'border-[var(--accent-40)] bg-[var(--accent-10)]'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      <span className="h-4 w-4 rounded-full" style={{ backgroundColor: preset.seed.primary }} />
                      <span className="h-4 w-4 rounded-full" style={{ backgroundColor: preset.seed.accent }} />
                      <span className="h-4 w-4 rounded-full border border-white/10" style={{ backgroundColor: preset.seed.bg }} />
                    </div>
                    {presetKey === preset.key ? <Check className="h-3.5 w-3.5 text-[var(--accent-300)]" /> : null}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{preset.name}</div>
                    <div className="text-[11px] text-slate-500">{preset.description}</div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="space-y-2">
                {SEED_COLOR_FIELDS.map((field) => (
                  <ColorField
                    key={field.key}
                    label={field.label}
                    value={seed[field.key]}
                    onChange={(value) => updateSeed({ [field.key]: value })}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Sliders className="h-3.5 w-3.5" />
                Effects
              </div>

              <div className="space-y-2">
                <SliderField
                  label="Corner radius"
                  value={seed.radius}
                  min={0}
                  max={28}
                  unit="px"
                  onChange={(value) => updateSeed({ radius: value })}
                />
                <SliderField
                  label="Glass effect"
                  value={Math.round(seed.glass * 100)}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(value) => updateSeed({ glass: value / 100 })}
                />
                <SliderField
                  label="Blur amount"
                  value={seed.blur}
                  min={0}
                  max={40}
                  unit="px"
                  onChange={(value) => updateSeed({ blur: value })}
                />
                <SliderField
                  label="Shadow intensity"
                  value={Math.round(seed.shadowIntensity * 100)}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(value) => updateSeed({ shadowIntensity: value / 100 })}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={resetToDefault}
            className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to default
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open theme engine"
        className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-[var(--accent-500)] text-white shadow-[0_15px_40px_var(--accent-40)] transition hover:scale-105"
      >
        <Palette className="h-5 w-5" />
      </button>
    </div>
  )
}

export default ThemeCustomizer