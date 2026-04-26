import { useState, useEffect, useMemo } from 'react'
import { supabase } from '../lib/supabase'
import { timeAgo } from '../lib/constants'
import { Tag, Pill } from './Shared'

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
  const [posts,   setPosts]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)
  const [search,  setSearch]  = useState('')
  const [typeF,   setTypeF]   = useState(null)

  useEffect(() => {
    supabase
      .from('posts')
      .select('*')
      .eq('channel', 'resources')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) setError(error.message)
        else setPosts(data || [])
        setLoading(false)
      })
  }, [])

  const filtered = useMemo(() => {
    let r = posts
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
  }, [posts, typeF, search])

  return (
    <div>
      <div className="search-wrap">
        <span className="search-icon">⌕</span>
        <input
          className="search-input"
          placeholder="Search resources..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div className="filter-row">
        <Pill label="All"         active={!typeF}           onClick={() => setTypeF(null)} />
        <Pill label="✓ Offering"  active={typeF === 'offer'} color="#4aaa88"
          onClick={() => setTypeF(f => f === 'offer' ? null : 'offer')} />
        <Pill label="⟳ Seeking"   active={typeF === 'need'}  color="#e08050"
          onClick={() => setTypeF(f => f === 'need'  ? null : 'need')} />
      </div>
      <div className="count">{filtered.length} post{filtered.length !== 1 ? 's' : ''}</div>

      {loading && <div className="loading">Loading...</div>}
      {error   && <div className="error-msg">Error: {error}</div>}
      {!loading && !error && filtered.length === 0 && (
        <div className="empty">Nothing here yet.</div>
      )}
      {!loading && (
        <div className="cards-list">
          {filtered.map(p => <PostCard key={p.id} post={p} />)}
        </div>
      )}
    </div>
  )
}
