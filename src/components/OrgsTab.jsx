import { useState, useEffect, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import { ORG_CATEGORIES, CAT_COLOR } from '../lib/constants'
import { STATE_ORGS, STATE_NAMES } from '../lib/stateOrgs'
import { Tag, Pill } from './Shared'

function OrgCard({ org, isLocal }) {
  const cat   = ORG_CATEGORIES.find(c => c.id === org.category)
  const color = cat ? CAT_COLOR[org.category] : '#4aaa88'
  return (
    <div className="org-card" style={{ borderTopColor: color }}>
      {isLocal && (
        <span style={{
          background: '#4aaa8818', color: '#4aaa88',
          border: '1px solid #4aaa8830', borderRadius: '2px',
          padding: '1px 6px', fontSize: '9px', fontFamily: 'monospace',
          alignSelf: 'flex-start',
        }}>📍 local</span>
      )}
      <div className="org-header">
        <span className="org-name">{org.name}</span>
        {cat && (
          <span style={{
            background: color + '18', color,
            border: `1px solid ${color}30`,
            borderRadius: '2px', padding: '1px 6px',
            fontSize: '9px', whiteSpace: 'nowrap', flexShrink: 0,
          }}>
            {cat.icon} {cat.label}
          </span>
        )}
      </div>
      <p className="card-body">{org.description || org.desc}</p>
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

function SectionHeader({ label }) {
  return (
    <div style={{
      color: '#1e3a52', fontSize: '9px', fontFamily: 'monospace',
      textTransform: 'uppercase', letterSpacing: '0.1em',
      padding: '6px 0 10px',
      borderBottom: '1px solid #0e1726',
      marginBottom: '12px',
    }}>{label}</div>
  )
}

export default function OrgsTab({ location }) {
  const [orgs,    setOrgs]    = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [search,  setSearch]  = useState('')
  const [catF,    setCatF]    = useState(null)

  // local orgs from static dataset
  const localOrgs = useMemo(() => {
    if (!location?.inUSA || !location?.state) return []
    return (STATE_ORGS[location.state] || []).map((o, i) => ({
      ...o,
      id: `local-${i}`,
      tags: o.tags || [],
    }))
  }, [location])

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

  const filteredLocal = useMemo(() => {
    let r = localOrgs
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(o =>
        o.name.toLowerCase().includes(q) ||
        o.desc?.toLowerCase().includes(q) ||
        o.tags?.some(t => t.toLowerCase().includes(q))
      )
    }
    return r
  }, [localOrgs, search])

  const filteredNational = useMemo(() => {
    let r = orgs
    if (catF) r = r.filter(o => o.category === catF)
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(o =>
        o.name.toLowerCase().includes(q) ||
        o.description?.toLowerCase().includes(q) ||
        o.tags?.some(t => t.toLowerCase().includes(q))
      )
    }
    return r
  }, [orgs, catF, search])

  const stateName = location?.state ? STATE_NAMES[location.state] : null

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

      {/* 211 local finder callout */}
      {location?.inUSA && (
        <div style={{
          background: '#0a1520', border: '1px solid #1a2e40',
          borderRadius: '3px', padding: '12px 14px',
          marginBottom: '14px', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '8px',
        }}>
          <div>
            <span style={{ color: '#4aaa88', fontSize: '11px', fontFamily: 'monospace' }}>
              📞 211
            </span>
            <span style={{ color: '#2a5a6a', fontSize: '11px', fontFamily: 'monospace', marginLeft: '8px' }}>
              Call or text for real-time local help
              {location.zip ? ` near ${location.zip}` : stateName ? ` in ${stateName}` : ''}
            </span>
          </div>
          <a
            href={location.zip
              ? `https://www.211.org/get-help/zip/${location.zip}`
              : `https://www.211.org`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#4aaa88', fontSize: '10px',
              fontFamily: 'monospace', textDecoration: 'none',
            }}
          >
            Search 211 directory →
          </a>
        </div>
      )}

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

      {loading && <div className="loading">Loading...</div>}
      {error   && <div className="error-msg">Error: {error}</div>}

      {/* local section */}
      {!loading && filteredLocal.length > 0 && (
        <div style={{ marginBottom: '28px' }}>
          <SectionHeader label={`${stateName} resources`} />
          <div className="cards-grid">
            {filteredLocal.map(o => <OrgCard key={o.id} org={o} isLocal={true} />)}
          </div>
        </div>
      )}

      {/* national section */}
      {!loading && filteredNational.length > 0 && (
        <div>
          {filteredLocal.length > 0 && (
            <SectionHeader label="National organizations" />
          )}
          <div className="count" style={{ marginBottom: '12px' }}>
            {filteredNational.length} national org{filteredNational.length !== 1 ? 's' : ''}
          </div>
          <div className="cards-grid">
            {filteredNational.map(o => <OrgCard key={o.id} org={o} isLocal={false} />)}
          </div>
        </div>
      )}

      {!loading && filteredLocal.length === 0 && filteredNational.length === 0 && (
        <div className="empty">No orgs found.</div>
      )}
    </div>
  )
}
