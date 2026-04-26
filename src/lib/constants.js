export const ORG_CATEGORIES = [
  { id: 'food',        label: 'Food',          icon: '🌾' },
  { id: 'housing',     label: 'Housing',       icon: '🏠' },
  { id: 'health',      label: 'Health',        icon: '💊' },
  { id: 'legal',       label: 'Legal',         icon: '⚖️'  },
  { id: 'crisis',      label: 'Crisis',        icon: '🆘' },
  { id: 'immigration', label: 'Immigration',   icon: '🌐' },
  { id: 'lgbtq',       label: 'LGBTQ+',        icon: '🏳️‍🌈' },
  { id: 'financial',   label: 'Financial',     icon: '💵' },
  { id: 'mental',      label: 'Mental Health', icon: '🧠' },
  { id: 'disability',  label: 'Disability',    icon: '♿' },
  { id: 'seniors',     label: 'Seniors',       icon: '🧓' },
  { id: 'childcare',   label: 'Child & Family',icon: '👶' },
]

export const CAT_COLOR = {
  food:        '#d4845a',
  housing:     '#5b8fa8',
  health:      '#6aaa6a',
  legal:       '#8b7bb5',
  crisis:      '#c0392b',
  immigration: '#2e86ab',
  lgbtq:       '#d45f8f',
  financial:   '#4aaa88',
  mental:      '#7b9dc7',
  disability:  '#7d9b76',
  seniors:     '#a0826d',
  childcare:   '#e0a030',
}

export function timeAgo(ts) {
  const diff = (Date.now() - new Date(ts)) / 1000
  if (diff < 60)     return 'just now'
  if (diff < 3600)   return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400)  return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}
