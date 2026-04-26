import { useState, useMemo } from 'react'
import { timeAgo } from '../lib/constants'
import { Tag, Pill } from './Shared'

// Static example posts — no Supabase reads, no writes
const EXAMPLE_POSTS = [
  { id: 1, type: 'offer', title: 'Winter coats — all sizes',
    body: 'Cleaned out my closet. ~15 coats from kids S to adult XL. Free, DM me.',
    author: 'juniper_w', created_at: new Date(Date.now() - 2*3600*1000).toISOString(),
    tags: ['clothing','winter'] },
  { id: 2, type: 'need', title: 'Need a working laptop',
    body: "Starting a coding bootcamp next month, can't afford hardware. Any condition considered.",
    author: 'tomas_r', created_at: new Date(Date.now() - 5*3600*1000).toISOString(),
    tags: ['tech','education'] },
  { id: 3, type: 'offer', title: 'Baby gear — stroller, bouncer, playmat',
    body: 'Kid is 2. Everything in good shape, just sitting in storage. Pickup preferred.',
    author: 'dev_k', created_at: new Date(Date.now() - 2*86400*1000).toISOString(),
    tags: ['baby','childcare'] },
  { id: 4, type: 'need', title: 'Twin mattress / bed frame',
    body: 'Moving into a new place after a rough few months. Anything helps.',
    author: 'sasha_b', created_at: new Date(Date.now() - 3*86400*1000).toISOString(),
    tags: ['furniture','housing'] },
]

function PostCard({ post }) {
  const isOffer = post.type === 'offer'
  const accent  = isOffer ? '#4aaa88' : '#e08050'
  return (
    <div className={`post-card ${isOffer ? '' : 'need'}`}>
      <div className="card-meta">
        <span style={{
          background: accent + '18', color: accent,
          border: `1px solid ${accent}30`,
          borderRadius: '2px', padding: '1px 7px',
          fontSize: '9px', letterSpacing: '0.07em', textTransform: 'uppercase',
        }}>
          {isOffer ? 'offering' : 'seeking'}
        </span>
        <span className="card-author">
          {post.author} · {timeAgo(post.created_at)}
        </span>
      </div>
      <p className="card-title">{post.title}</p>
      <p className="card-body">{post.body}</p>
      {post.tags?.length > 0 && (
        <div className="tags-row">
          {post.tags.map(t => <Tag key={t} label={t} color={accent} />)}
        </div>
      )}
    </div>
  )
}

export default function ResourcesTab() {
  const [search, setSearch] = useState('')
  const [typeF,  setTypeF]  = useState(null)

  const filtered = useMemo(() => {
    let r = EXAMPLE_POSTS
    if (typeF) r = r.filter(p => p.type === typeF)
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q)  ||
        p.tags?.some(t => t.toLowerCase().includes(q))
      )
    }
    return r
  }, [typeF, search])

  return (
    <div>
      {/* coming soon notice */}
      <div style={{
        background: 'var(--bg2)',
        border: '1px solid #7a4a00',
        borderLeft: '3px solid #b86a00',
        borderRadius: 'var(--radius, 3px)',
        padding: '12px 16px',
        marginBottom: '18px',
        fontFamily: 'var(--mono)',
      }}>
        <p style={{ color: '#ffd080', fontSize: '12px', fontWeight: '700', marginBottom: '4px' }}>
          🚧 Coming soon
        </p>
        <p style={{ color: '#a07030', fontSize: '11px', lineHeight: 1.6, margin: 0 }}>
          Resource Share will let community members post things they're offering or looking for —
          food, clothing, furniture, gear, and more. Submissions are disabled while the site is in development.
          The posts below are examples of what this will look like.
        </p>
      </div>

      <div className="search-wrap">
        <span className="search-icon">⌕</span>
        <input
          className="search-input"
          placeholder="Search example posts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="filter-row">
        <Pill label="All"        active={!typeF}            onClick={() => setTypeF(null)} />
        <Pill label="✓ Offering" active={typeF === 'offer'} color="#4aaa88"
          onClick={() => setTypeF(f => f === 'offer' ? null : 'offer')} />
        <Pill label="⟳ Seeking"  active={typeF === 'need'}  color="#e08050"
          onClick={() => setTypeF(f => f === 'need'  ? null : 'need')} />
      </div>
      <div className="count">{filtered.length} example post{filtered.length !== 1 ? 's' : ''}</div>
      <div className="cards-list">
        {filtered.map(p => <PostCard key={p.id} post={p} />)}
      </div>
    </div>
  )
}
