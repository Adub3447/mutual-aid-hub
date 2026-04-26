import { useState, useEffect } from 'react'
import ResourcesTab from './components/ResourcesTab'
import SkillsTab from './components/SkillsTab'
import OrgsTab from './components/OrgsTab'
import WelcomeScreen from './components/WelcomeScreen'
import ThemeScreen from './components/ThemeScreen'
import SettingsMenu from './components/SettingsMenu'
import { applyTheme, loadSavedTheme } from './lib/themes'
import './index.css'

const LOCATION_KEY   = 'mutualaid_location'
const THEME_KEY      = 'mutualaid_theme'
const THEME_DONE_KEY = 'mutualaid_theme_done'

const TABS = [
  { id: 'orgs',      label: 'Org Directory',  icon: '🗂',
    desc: 'Organizations and hotlines — local and national.',
    live: true },
  { id: 'resources', label: 'Resource Share', icon: '📦',
    desc: 'Give or find physical goods, money, space, and material needs.',
    live: false },
  { id: 'skills',    label: 'Skill Share',    icon: '🛠',
    desc: 'Offer or request skills, knowledge, time, and labor.',
    live: false },
]

export default function App() {
  const [location,        setLocation]        = useState(null)
  const [theme,           setTheme]           = useState('accessible')
  const [themeDone,       setThemeDone]       = useState(false)
  const [showThemePicker, setShowThemePicker] = useState(false)
  const [ready,           setReady]           = useState(false)
  const [tab,             setTab]             = useState('orgs')
  const [refreshKey,      setRefreshKey]      = useState(0)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCATION_KEY)
      if (saved) setLocation(JSON.parse(saved))
    } catch (_) {}

    const savedTheme = loadSavedTheme() || 'accessible'
    applyTheme(savedTheme)
    setTheme(savedTheme)

    try {
      if (localStorage.getItem(THEME_DONE_KEY)) setThemeDone(true)
    } catch (_) {}

    setReady(true)
  }, [])

  const handleLocation = (loc) => {
    setLocation(loc)
    try { localStorage.setItem(LOCATION_KEY, JSON.stringify(loc)) } catch (_) {}
  }

  const handleThemeOnboarding = (themeId) => {
    setTheme(themeId)
    applyTheme(themeId)
    setThemeDone(true)
    try {
      localStorage.setItem(THEME_KEY, themeId)
      localStorage.setItem(THEME_DONE_KEY, '1')
    } catch (_) {}
  }

  const handleThemeChange = (themeId) => {
    setTheme(themeId)
    applyTheme(themeId)
    setShowThemePicker(false)
    try { localStorage.setItem(THEME_KEY, themeId) } catch (_) {}
  }

  const resetLocation = () => {
    setLocation(null)
    try { localStorage.removeItem(LOCATION_KEY) } catch (_) {}
  }

  const restartAll = () => {
    setLocation(null)
    setThemeDone(false)
    setTheme('accessible')
    applyTheme('accessible')
    try {
      localStorage.removeItem(LOCATION_KEY)
      localStorage.removeItem(THEME_KEY)
      localStorage.removeItem(THEME_DONE_KEY)
    } catch (_) {}
  }

  if (!ready)     return null
  if (!location)  return <WelcomeScreen onComplete={handleLocation} />
  if (!themeDone) return <ThemeScreen onComplete={handleThemeOnboarding} isModal={false} currentTheme={theme} />

  const currentTab = TABS.find(t => t.id === tab)

  return (
    <div className="app">

      <SettingsMenu
        location={location}
        theme={theme}
        onChangeTheme={() => setShowThemePicker(true)}
        onChangeLocation={resetLocation}
        onRestart={restartAll}
      />

      {showThemePicker && (
        <ThemeScreen
          onComplete={handleThemeChange}
          isModal={true}
          currentTheme={theme}
        />
      )}

      {/* dev banner */}
      <div style={{
        background: '#7a4a00',
        borderBottom: '1px solid #b86a00',
        padding: '8px 24px 8px 60px',
        fontSize: '11px',
        fontFamily: 'var(--mono)',
        color: '#ffd080',
        lineHeight: 1.6,
      }}>
        <strong>🚧 Under development.</strong>
        {' '}Only the <strong>Org Directory</strong> is live.
        {' '}Resource Share and Skill Share are shown as examples of planned features — submissions are disabled.
      </div>

      <header>
        <div className="header-inner">
          <div className="header-left">
            <div className="header-badges">
              <span className="badge-green">MUTUAL AID</span>
              <span className="badge-dim">COMMUNITY HUB</span>
            </div>
            <h1>Give. Get. Connect.</h1>
            <p className="subtitle">
              Share resources, trade skills, and find local + national support.
            </p>
          </div>
        </div>
        <nav>
          {TABS.map(t => (
            <button
              key={t.id}
              className={`tab-btn ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
              style={{ opacity: t.live ? 1 : 0.5 }}
            >
              {t.icon} {t.label}
              {!t.live && (
                <span style={{
                  marginLeft: '5px',
                  fontSize: '8px',
                  background: '#7a4a00',
                  color: '#ffd080',
                  padding: '1px 5px',
                  borderRadius: '2px',
                  verticalAlign: 'middle',
                }}>soon</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      <div className="channel-desc">
        {currentTab?.desc}
        {!currentTab?.live && (
          <span style={{ color: '#b86a00', marginLeft: '8px' }}>
            — coming soon. Shown here as a preview only.
          </span>
        )}
      </div>

      <main>
        {tab === 'orgs'      && <OrgsTab      key={`o-${refreshKey}`} location={location} />}
        {tab === 'resources' && <ResourcesTab key={`r-${refreshKey}`} readOnly />}
        {tab === 'skills'    && <SkillsTab    key={`s-${refreshKey}`} readOnly />}
      </main>
    </div>
  )
}
