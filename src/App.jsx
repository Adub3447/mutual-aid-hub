import { useState, useEffect } from 'react'
import ResourcesTab from './components/ResourcesTab'
import SkillsTab from './components/SkillsTab'
import OrgsTab from './components/OrgsTab'
import PostForm from './components/PostForm'
import OrgForm from './components/OrgForm'
import WelcomeScreen from './components/WelcomeScreen'
import ThemeScreen from './components/ThemeScreen'
import { STATE_NAMES } from './lib/stateOrgs'
import { applyTheme, loadSavedTheme, THEMES } from './lib/themes'
import './index.css'

const LOCATION_KEY = 'mutualaid_location'
const THEME_DONE_KEY = 'mutualaid_theme_done'

const TABS = [
  { id: 'resources', label: 'Resource Share', icon: '📦',
    desc: 'Give or find physical goods, money, space, and material needs.' },
  { id: 'skills',    label: 'Skill Share',    icon: '🛠',
    desc: 'Offer or request skills, knowledge, time, and labor.' },
  { id: 'orgs',      label: 'Org Directory',  icon: '🗂',
    desc: 'Organizations and hotlines — local and national.' },
]

export default function App() {
  const [location,   setLocation]   = useState(null)
  const [theme,      setTheme]      = useState('default')
  const [themeDone,  setThemeDone]  = useState(false)
  const [ready,      setReady]      = useState(false)
  const [tab,        setTab]        = useState('orgs')
  const [showPost,   setShowPost]   = useState(false)
  const [showOrg,    setShowOrg]    = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  useEffect(() => {
    // restore location
    try {
      const saved = localStorage.getItem(LOCATION_KEY)
      if (saved) setLocation(JSON.parse(saved))
    } catch (_) {}

    // restore theme
    const savedTheme = loadSavedTheme()
    applyTheme(savedTheme)
    setTheme(savedTheme)

    // restore theme-done flag
    try {
      if (localStorage.getItem(THEME_DONE_KEY)) setThemeDone(true)
    } catch (_) {}

    setReady(true)
  }, [])

  const handleLocation = (loc) => {
    setLocation(loc)
    try { localStorage.setItem(LOCATION_KEY, JSON.stringify(loc)) } catch (_) {}
  }

  const handleTheme = (themeId) => {
    setTheme(themeId)
    applyTheme(themeId)
    setThemeDone(true)
    try { localStorage.setItem(THEME_DONE_KEY, '1') } catch (_) {}
  }

  const resetLocation = () => {
    setLocation(null)
    try { localStorage.removeItem(LOCATION_KEY) } catch (_) {}
  }

  const changeTheme = () => {
    setThemeDone(false)
    try { localStorage.removeItem(THEME_DONE_KEY) } catch (_) {}
  }

  const refresh = () => setRefreshKey(k => k + 1)

  if (!ready) return null

  // step 1: location
  if (!location) return <WelcomeScreen onComplete={handleLocation} />

  // step 2: theme
  if (!themeDone) return <ThemeScreen onComplete={handleTheme} />

  // step 3: main app
  const locationLabel = location.inUSA
    ? [location.zip, location.state ? STATE_NAMES[location.state] : null]
        .filter(Boolean).join(', ')
    : 'Outside US'

  return (
    <div className="app">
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
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
            <button
              className="btn-post"
              onClick={() => tab === 'orgs' ? setShowOrg(true) : setShowPost(true)}
            >
              {tab === 'orgs' ? '+ Suggest org' : '+ Post'}
            </button>
            <button onClick={resetLocation} style={{
              background: 'none', border: 'none',
              color: 'var(--text3)', cursor: 'pointer',
              fontSize: '10px', fontFamily: 'var(--mono)', padding: 0,
            }}>
              📍 {locationLabel} · change
            </button>
            <button onClick={changeTheme} style={{
              background: 'none', border: 'none',
              color: 'var(--text3)', cursor: 'pointer',
              fontSize: '10px', fontFamily: 'var(--mono)', padding: 0,
            }}>
              🎨 {THEMES[theme]?.label} · change theme
            </button>
          </div>
        </div>
        <nav>
          {TABS.map(t => (
            <button
              key={t.id}
              className={`tab-btn ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="channel-desc">
        {TABS.find(t => t.id === tab)?.desc}
      </div>

      <main>
        {tab === 'resources' && <ResourcesTab key={`r-${refreshKey}`} />}
        {tab === 'skills'    && <SkillsTab    key={`s-${refreshKey}`} />}
        {tab === 'orgs'      && <OrgsTab      key={`o-${refreshKey}`} location={location} />}
      </main>

      {showPost && (
        <PostForm
          channel={tab}
          onClose={() => setShowPost(false)}
          onSuccess={() => { setShowPost(false); refresh() }}
        />
      )}
      {showOrg && (
        <OrgForm
          onClose={() => setShowOrg(false)}
          onSuccess={() => setShowOrg(false)}
        />
      )}
    </div>
  )
}
