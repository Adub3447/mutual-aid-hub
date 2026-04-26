// ── theme definitions ─────────────────────────────────────────────────────────
// Each theme overrides the CSS custom properties on :root.
// Font is injected into <head> dynamically.

export const THEMES = {
  default: {
    id: 'default',
    label: 'Default',
    desc: 'Dark terminal. The original.',
    vars: {
      '--bg':      '#060810',
      '--bg2':     '#0b0e18',
      '--bg3':     '#07090f',
      '--border':  '#111928',
      '--text':    '#dcd8d0',
      '--text2':   '#7a8fa0',
      '--text3':   '#2e4a62',
      '--green':   '#4aaa88',
      '--orange':  '#e08050',
      '--mono':    "'DM Mono', 'Courier New', monospace",
      '--radius':  '3px',
      '--font-size-base': '13px',
    },
    googleFont: 'DM+Mono:wght@400;500',
  },

  accessible: {
    id: 'accessible',
    label: 'High Contrast',
    desc: 'Large text, strong contrast, clear borders.',
    vars: {
      '--bg':      '#000000',
      '--bg2':     '#0a0a0a',
      '--bg3':     '#111111',
      '--border':  '#ffffff',
      '--text':    '#ffffff',
      '--text2':   '#eeeeee',
      '--text3':   '#bbbbbb',
      '--green':   '#00ff88',
      '--orange':  '#ffaa00',
      '--mono':    "'Atkinson Hyperlegible', Arial, sans-serif",
      '--radius':  '4px',
      '--font-size-base': '16px',
    },
    googleFont: 'Atkinson+Hyperlegible:wght@400;700',
    bodyClass: 'theme-accessible',
  },

  blobby: {
    id: 'blobby',
    label: 'Blobby',
    desc: 'Soft, rounded, pastel. Very friendly.',
    vars: {
      '--bg':      '#fdf6ff',
      '--bg2':     '#f3eaff',
      '--bg3':     '#ede0ff',
      '--border':  '#d4b8f0',
      '--text':    '#2d1b4e',
      '--text2':   '#6b4f8a',
      '--text3':   '#a88cc0',
      '--green':   '#7ec8a0',
      '--orange':  '#f0a070',
      '--mono':    "'Nunito', 'Helvetica Neue', sans-serif",
      '--radius':  '20px',
      '--font-size-base': '14px',
    },
    googleFont: 'Nunito:wght@400;600;800',
  },

  modern: {
    id: 'modern',
    label: 'Modern',
    desc: 'Clean, light, minimal. Professional.',
    vars: {
      '--bg':      '#f8f9fb',
      '--bg2':     '#ffffff',
      '--bg3':     '#f0f2f5',
      '--border':  '#e2e6ec',
      '--text':    '#111827',
      '--text2':   '#4b5563',
      '--text3':   '#9ca3af',
      '--green':   '#059669',
      '--orange':  '#d97706',
      '--mono':    "'Inter', 'Helvetica Neue', sans-serif",
      '--radius':  '8px',
      '--font-size-base': '14px',
    },
    googleFont: 'Inter:wght@400;500;600;700',
  },

  cyber: {
    id: 'cyber',
    label: 'Cyber',
    desc: 'Neon on black. Maximum attitude.',
    vars: {
      '--bg':      '#000000',
      '--bg2':     '#080010',
      '--bg3':     '#030008',
      '--border':  '#ff00ff44',
      '--text':    '#ff00ff',
      '--text2':   '#cc00ff',
      '--text3':   '#660088',
      '--green':   '#00ffcc',
      '--orange':  '#ff6600',
      '--mono':    "'Share Tech Mono', 'Courier New', monospace",
      '--radius':  '0px',
      '--font-size-base': '13px',
    },
    googleFont: 'Share+Tech+Mono',
  },
}

// Apply a theme to document root
export function applyTheme(themeId) {
  const theme = THEMES[themeId] || THEMES.default
  const root  = document.documentElement

  // set CSS vars
  Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v))

  // font size on body
  document.body.style.fontSize = theme.vars['--font-size-base'] || '13px'
  document.body.style.fontFamily = theme.vars['--mono']

  // swap google font
  const existing = document.getElementById('theme-font')
  if (existing) existing.remove()
  if (theme.googleFont) {
    const link = document.createElement('link')
    link.id   = 'theme-font'
    link.rel  = 'stylesheet'
    link.href = `https://fonts.googleapis.com/css2?family=${theme.googleFont}&display=swap`
    document.head.appendChild(link)
  }

  // body class for extra overrides
  document.body.className = theme.bodyClass || ''

  // persist
  try { localStorage.setItem('mutualaid_theme', themeId) } catch (_) {}
}

export function loadSavedTheme() {
  try {
    const saved = localStorage.getItem('mutualaid_theme')
    if (saved && THEMES[saved]) return saved
  } catch (_) {}
  return 'default'
}
