import { useState, useEffect, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import { ORG_CATEGORIES, CAT_COLOR } from '../lib/constants'
import { Tag, Pill } from './Shared'

function OrgCard({ org }) {
  const cat   = ORG_CATEGORIES.find(c => c.id === org.category)
  const color = CAT_COLOR[org.category] || '#888'
  return (
    <div className="org-card" style={{ borderTopColor: color }}>
      <div className="org-header">
        <span className="org-name">{org.name}</span>
        <span style={{
          background: color + '18', color,
          border: `1px solid ${color}30`,
          borderRadius: '2px', padding: '1px 6px',
          fontSize: '9px', whiteSpace: 'nowrap', flexShrink: 0,
        }}>
          {cat?.icon} {cat?.label}
        </span>
      </div>
      <p className="card-body">{org.desc}</p>
      <div className="org-links">
        {org.url && (
          <a href={org.url} target="_blank" rel="noopener noreferrer"
            className="org-link" style={{ color }}>
            → site
          </a>
        )}
        {org.phone && <span className="org-phone">☎ {org.phone}</span>}
      </div>
      {org.tags?.length > 0 && (
        <div className="tags-row">
          {org.tags.map(t => <Tag key={t} label={t} />)}
        </div>
      )}
    </div>
  )
}

export default function OrgsTab() {
  const [orgs,    setOrgs]    = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [search,  setSearch]  = useState('')
  const [catF,    setCatF]    = useState(null)

  useEffect(() => {
    supabase
      .from('orgs')
      .select('*')
      .eq('approved', true)
      .order('name')
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setOrgs(data || [])
        setLoading(false)
      })
  }, [])

  const filtered = useMemo(() => {
    let r = orgs
    if (catF) r = r.filter(o => o.category === catF)
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(o =>
        o.name.toLowerCase().includes(q) ||
        o.desc.toLowerCase().includes(q) ||
        o.tags?.some(t => t.toLowerCase().includes(q))
      )
    }
    return r
  }, [orgs, catF, search])

  return (
    <div>
      <div className="search-wrap">
        <span className="search-icon">⌕</span>
        <input
          className="search-input"
          placeholder="Search orgs, needs, hotlines..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="filter-row">
        <Pill label="All" active={!catF} onClick={() => setCatF(null)} />
        {ORG_CATEGORIES.map(c => (
          <Pill key={c.id}
            label={`${c.icon} ${c.label}`}
            active={catF === c.id}
            color={CAT_COLOR[c.id]}
            onClick={() => setCatF(x => x === c.id ? null : c.id)}
          />
        ))}
      </div>
      <div className="count">{filtered.length} org{filtered.length !== 1 ? 's' : ''}</div>

      {loading && <div className="loading">Loading...</div>}
      {error   && <div className="error-msg">Error: {error}</div>}
      {!loading && !error && filtered.length === 0 && (
        <div className="empty">No orgs found.</div>
      )}
      {!loading && (
        <div className="cards-grid">
          {filtered.map(o => <OrgCard key={o.id} org={o} />)}
        </div>
      )}
    </div>
  )
}
