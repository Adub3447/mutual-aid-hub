import { useState } from 'react'
import ResourcesTab from './components/ResourcesTab'
import SkillsTab from './components/SkillsTab'
import OrgsTab from './components/OrgsTab'
import PostForm from './components/PostForm'
import OrgForm from './components/OrgForm'
import './index.css'

const TABS = [
  { id: 'resources', label: 'Resource Share', icon: '📦',
    desc: 'Give or find physical goods, money, space, and material needs.' },
  { id: 'skills',    label: 'Skill Share',    icon: '🛠',
    desc: 'Offer or request skills, knowledge, time, and labor.' },
  { id: 'orgs',      label: 'Org Directory',  icon: '🗂',
    desc: 'National organizations and hotlines for direct assistance.' },
]

export default function App() {
  const [tab, setTab]               = useState('resources')
  const [showPost, setShowPost]     = useState(false)
  const [showOrg, setShowOrg]       = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const refresh = () => setRefreshKey(k => k + 1)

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
          <button
            className="btn-post"
            onClick={() => tab === 'orgs' ? setShowOrg(true) : setShowPost(true)}
          >
            {tab === 'orgs' ? '+ Suggest org' : '+ Post'}
          </button>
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
        {tab === 'orgs'      && <OrgsTab      key={`o-${refreshKey}`} />}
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
