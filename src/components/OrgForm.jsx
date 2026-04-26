import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { ORG_CATEGORIES } from '../lib/constants'

export default function OrgForm({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: '', category: '', desc: '', url: '', phone: '', tags: '',
  })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [done,    setDone]    = useState(false)

  const set   = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const ready = form.name.trim() && form.category && form.desc.trim()

  const submit = async () => {
    if (!ready) return
    setLoading(true)
    setError(null)

    const { error } = await supabase.from('orgs').insert({
      name:     form.name.trim(),
      category: form.category,
      description: form.desc.trim(),
      url:      form.url.trim()   || null,
      phone:    form.phone.trim() || null,
      tags:     form.tags.split(',').map(t => t.trim()).filter(Boolean),
      approved: false,  // goes into moderation queue
    })

    setLoading(false)
    if (error) setError(error.message)
    else       setDone(true)
  }

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        {done ? (
          <div className="done-screen">
            <div className="done-check">✓</div>
            <p className="done-msg">Submitted for review.</p>
            <p style={{ color: '#1e3a52', fontSize: '10px', marginTop: '6px' }}>
              It'll appear once approved.
            </p>
            <button className="btn-close" onClick={onSuccess}>Close</button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <span className="modal-title">Suggest an org</span>
              <button className="modal-close" onClick={onClose}>×</button>
            </div>

            {error && <div className="error-msg">{error}</div>}

            <div className="form-fields">
              <div>
                <label className="field-label">Name *</label>
                <input className="field-input"
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  placeholder="Organization name"
                />
              </div>
              <div>
                <label className="field-label">Category *</label>
                <select className="field-select"
                  value={form.category}
                  onChange={e => set('category', e.target.value)}
                >
                  <option value="">Select...</option>
                  {ORG_CATEGORIES.map(c => (
                    <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Description *</label>
                <textarea className="field-textarea"
                  rows={3}
                  value={form.desc}
                  onChange={e => set('desc', e.target.value)}
                  placeholder="One or two sentences on who they help and how."
                />
              </div>
              <div>
                <label className="field-label">Website</label>
                <input className="field-input"
                  value={form.url}
                  onChange={e => set('url', e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="field-label">Phone / hotline</label>
                <input className="field-input"
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  placeholder="1-800-..."
                />
              </div>
              <div>
                <label className="field-label">Tags</label>
                <input className="field-input"
                  value={form.tags}
                  onChange={e => set('tags', e.target.value)}
                  placeholder="comma-separated"
                />
              </div>
              <button
                className="btn-primary"
                onClick={submit}
                disabled={!ready || loading}
              >
                {loading ? 'Submitting...' : 'Submit →'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
