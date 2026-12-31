// Each preset is just a seed object — the engine (themeEngine.js) derives
// every surface, border, hover, and text-hierarchy color from these few
// values. To add a new brand theme, add one object here. Nothing else
// needs to change.

export const THEME_PRESETS = [
  {
    key: 'dark-enterprise',
    name: 'Dark Enterprise',
    description: 'Obsidian, electric indigo & cyan aurora',
    seed: {
      bg: '#050816', surface: '#0d1326', text: '#f8fafc',
      primary: '#6366f1', secondary: '#ec4899', accent: '#22d3ee',
      success: '#34d399', warning: '#fbbf24', danger: '#f43f5e', info: '#38bdf8',
      radius: 20, glass: 0.72, blur: 24, shadowIntensity: 0.75,
    },
  },
  {
    key: 'light-enterprise',
    name: 'Editorial Light',
    description: 'Warm alabaster, charcoal ink & deep cobalt',
    seed: {
      bg: '#f7f6f2', surface: '#ffffff', text: '#161615',
      primary: '#1e40af', secondary: '#0f766e', accent: '#1e40af',
      success: '#15803d', warning: '#b45309', danger: '#b91c1c', info: '#0369a1',
      radius: 14, glass: 0.25, blur: 14, shadowIntensity: 0.12,
    },
  },
  {
    key: 'azure',
    name: 'Azure',
    description: 'Microsoft Azure branding',
    seed: {
      bg: '#0b1220', surface: '#101c30', text: '#f8fafc',
      primary: '#0078d4', secondary: '#50e6ff', accent: '#0078d4',
      success: '#57a300', warning: '#f2c811', danger: '#e81123', info: '#50e6ff',
      radius: 8, glass: 0.5, blur: 20, shadowIntensity: 0.6,
    },
  },
  {
    key: 'aws',
    name: 'AWS',
    description: 'Amazon Web Services branding',
    seed: {
      bg: '#0f1115', surface: '#161a20', text: '#f2f2f2',
      primary: '#ff9900', secondary: '#232f3e', accent: '#ff9900',
      success: '#1d8102', warning: '#ff9900', danger: '#d13212', info: '#00a1c9',
      radius: 6, glass: 0.4, blur: 18, shadowIntensity: 0.6,
    },
  },
  {
    key: 'google-cloud',
    name: 'Google Cloud',
    description: 'Google Cloud Platform branding',
    seed: {
      bg: '#0b1220', surface: '#10151c', text: '#f8fafc',
      primary: '#4285f4', secondary: '#34a853', accent: '#ea4335',
      success: '#34a853', warning: '#fbbc05', danger: '#ea4335', info: '#4285f4',
      radius: 12, glass: 0.5, blur: 20, shadowIntensity: 0.55,
    },
  },
  {
    key: 'oracle',
    name: 'Oracle',
    description: 'Oracle Cloud Infrastructure branding',
    seed: {
      bg: '#0d0f10', surface: '#17181a', text: '#f5f5f5',
      primary: '#c74634', secondary: '#312d2a', accent: '#c74634',
      success: '#3c8f3c', warning: '#e2a53a', danger: '#c74634', info: '#4a90c2',
      radius: 4, glass: 0.4, blur: 16, shadowIntensity: 0.6,
    },
  },
  {
    key: 'ibm',
    name: 'IBM',
    description: 'IBM Carbon design language',
    seed: {
      bg: '#0a0a0a', surface: '#161616', text: '#f4f4f4',
      primary: '#0f62fe', secondary: '#393939', accent: '#0f62fe',
      success: '#24a148', warning: '#f1c21b', danger: '#da1e28', info: '#0043ce',
      radius: 0, glass: 0.3, blur: 12, shadowIntensity: 0.5,
    },
  },
  {
    key: 'github',
    name: 'GitHub',
    description: 'GitHub dark mode branding',
    seed: {
      bg: '#0d1117', surface: '#161b22', text: '#e6edf3',
      primary: '#238636', secondary: '#1f6feb', accent: '#1f6feb',
      success: '#238636', warning: '#9e6a03', danger: '#da3633', info: '#1f6feb',
      radius: 10, glass: 0.4, blur: 14, shadowIntensity: 0.5,
    },
  },
  {
    key: 'vercel',
    name: 'Vercel',
    description: 'Vercel monochrome branding',
    seed: {
      bg: '#000000', surface: '#111111', text: '#ffffff',
      primary: '#ffffff', secondary: '#888888', accent: '#ffffff',
      success: '#0cce6b', warning: '#f5a623', danger: '#ee0000', info: '#0070f3',
      radius: 8, glass: 0.5, blur: 20, shadowIntensity: 0.8,
    },
  },
  {
    key: 'linear',
    name: 'Linear',
    description: 'Linear.app branding',
    seed: {
      bg: '#0e0e12', surface: '#17171c', text: '#f7f8f8',
      primary: '#5e6ad2', secondary: '#8b8fa3', accent: '#5e6ad2',
      success: '#4cb782', warning: '#f2994a', danger: '#eb5757', info: '#5e6ad2',
      radius: 12, glass: 0.55, blur: 22, shadowIntensity: 0.65,
    },
  },
  {
    key: 'stripe',
    name: 'Stripe',
    description: 'Stripe branding',
    seed: {
      bg: '#0a0e17', surface: '#131a2b', text: '#f6f9fc',
      primary: '#635bff', secondary: '#00d4ff', accent: '#635bff',
      success: '#3ecf8e', warning: '#f5a623', danger: '#df1b41', info: '#00d4ff',
      radius: 12, glass: 0.5, blur: 20, shadowIntensity: 0.6,
    },
  },
  {
    key: 'slack',
    name: 'Slack',
    description: 'Slack dark mode branding',
    seed: {
      bg: '#1a1d21', surface: '#222529', text: '#f8f8f8',
      primary: '#4a154b', secondary: '#36c5f0', accent: '#36c5f0',
      success: '#2eb67d', warning: '#ecb22e', danger: '#e01e5a', info: '#36c5f0',
      radius: 10, glass: 0.4, blur: 16, shadowIntensity: 0.5,
    },
  },
  {
    key: 'notion',
    name: 'Notion',
    description: 'Notion dark mode branding',
    seed: {
      bg: '#191919', surface: '#202020', text: '#e9e9e7',
      primary: '#2f80ed', secondary: '#9b9a97', accent: '#2f80ed',
      success: '#4dab9a', warning: '#dfab01', danger: '#e03e3e', info: '#2f80ed',
      radius: 8, glass: 0.35, blur: 14, shadowIntensity: 0.45,
    },
  },
]

export function getPresetByKey(key) {
  return THEME_PRESETS.find((p) => p.key === key) || THEME_PRESETS[0]
}