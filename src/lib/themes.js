export const THEMES = {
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
  },

  default: {
    id: 'default',
    label: 'Terminal',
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

  blobbyDark: {
    id: 'blobbyDark',
    label: 'Blobby (Dark)',
    desc: 'Rounded and cozy, but dark.',
    vars: {
      '--bg':      '#1a0d2e',
      '--bg2':     '#241440',
      '--bg3':     '#160a26',
      '--border':  '#4a2a70',
      '--text':    '#f0d8ff',
      '--text2':   '#c4a0e8',
      '--text3':   '#7a5a9a',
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

  modernDark: {
    id: 'modernDark',
    label: 'Modern (Dark)',
    desc: 'Same clean lines, dark background.',
    vars: {
      '--bg':      '#0f1117',
      '--bg2':     '#1a1d27',
      '--bg3':     '#0a0c12',
      '--border':  '#2d3148',
      '--text':    '#f1f3f9',
      '--text2':   '#9ba3b8',
      '--text3':   '#4a5068',
      '--green':   '#34d399',
      '--orange':  '#fbbf24',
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

// Apply theme visually WITHOUT saving to localStorage
// Use this for hover previews
export function previewTheme(themeId) {
  const theme = THEMES[themeId] || THEMES.accessible
  const root  = document.documentElement
  Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v))
  document.body.style.fontSize   = theme.vars['--font-size-base'] || '16px'
  document.body.style.fontFamily = theme.vars['--mono']
  _swapFont(theme.googleFont)
  document.body.className = theme.bodyClass || ''
}

// Apply theme AND save to localStorage
// Use this when the user confirms a selection
export function applyTheme(themeId) {
  previewTheme(themeId)
  try { localStorage.setItem('mutualaid_theme', themeId) } catch (_) {}
}

function _swapFont(googleFont) {
  const existing = document.getElementById('theme-font')
  if (existing) existing.remove()
  if (googleFont) {
    const link = document.createElement('link')
    link.id   = 'theme-font'
    link.rel  = 'stylesheet'
    link.href = `https://fonts.googleapis.com/css2?family=${googleFont}&display=swap`
    document.head.appendChild(link)
  }
}

export function loadSavedTheme() {
  try {
    const saved = localStorage.getItem('mutualaid_theme')
    if (saved && THEMES[saved]) return saved
  } catch (_) {}
  return 'accessible'
}
