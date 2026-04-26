import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function PostForm({ channel, onClose, onSuccess }) {
  const [form, setForm] = useState({
    type: 'offer', title: '', body: '', author: '', tags: '',
  })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [done,    setDone]    = useState(false)

  const set   = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const ready = form.title.trim() && form.body.trim()

  const submit = async () => {
    if (!ready) return
    setLoading(true)
    setError(null)

    const { error } = await supabase.from('posts').insert({
      channel,
      type:   form.type,
      title:  form.title.trim(),
      body:   form.body.trim(),
      author: form.author.trim() || 'anonymous',
      tags:   form.tags.split(',').map(t => t.trim()).filter(Boolean),
    })

    setLoading(false)
    if (error) setError(error.message)
    else       setDone(true)
  }

  const channelLabel = channel === 'resources' ? 'Resource Share' : 'Skill Share'

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        {done ? (
          <div className="done-screen">
            <div className="done-check">✓</div>
            <p className="done-msg">Posted.</p>
            <button className="btn-close" onClick={onSuccess}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <span className="modal-title">Post to #{channelLabel}</span>
              <button className="modal-close" onClick={onClose}>×</button>
            </div>

            <div className="type-toggle">
              {['offer', 'need'].map(t => {
                const c      = t === 'offer' ? '#4aaa88' : '#e08050'
                const active = form.type === t
                return (
                  <button key={t}
                    className="type-btn"
                    onClick={() => set('type', t)}
                    style={active ? {
                      background:  c + '1a',
                      borderColor: c + '55',
                      color:       c,
                    } : {}}
                  >
                    {t === 'offer' ? "I'm offering" : "I'm seeking"}
                  </button>
                )
              })}
            </div>

            {error && <div className="error-msg">{error}</div>}

            <div className="form-fields">
              <div>
                <label className="field-label">Handle</label>
                <input className="field-input"
                  value={form.author}
                  onChange={e => set('author', e.target.value)}
                  placeholder="e.g. alex_t (or leave blank)"
                />
              </div>
              <div>
                <label className="field-label">Title *</label>
                <input className="field-input"
                  value={form.title}
                  onChange={e => set('title', e.target.value)}
                  placeholder={
                    channel === 'skills'
                      ? 'e.g. Free resume review'
                      : 'e.g. Winter coats, all sizes'
                  }
                />
              </div>
              <div>
                <label className="field-label">Details *</label>
                <textarea className="field-textarea"
                  rows={3}
                  value={form.body}
                  onChange={e => set('body', e.target.value)}
                  placeholder="What are you offering or looking for? How to reach you."
                />
              </div>
              <div>
                <label className="field-label">Tags</label>
                <input className="field-input"
                  value={form.tags}
                  onChange={e => set('tags', e.target.value)}
                  placeholder="comma-separated, e.g. clothing, winter"
                />
              </div>
              <button
                className="btn-primary"
                onClick={submit}
                disabled={!ready || loading}
              >
                {loading ? 'Posting...' : 'Post →'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
