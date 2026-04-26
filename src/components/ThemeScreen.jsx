import { useState, useEffect } from 'react'
import { THEMES, applyTheme, previewTheme } from '../lib/themes'

const PREVIEWS = {
  accessible: { bg: '#000000', card: '#0a0a0a', accent: '#00ff88', text: '#ffffff',  border: '#ffffff',   radius: '4px'  },
  default:    { bg: '#060810', card: '#0b0e18', accent: '#4aaa88', text: '#dcd8d0',  border: '#111928',   radius: '3px'  },
  blobby:     { bg: '#fdf6ff', card: '#f3eaff', accent: '#7ec8a0', text: '#2d1b4e',  border: '#d4b8f0',   radius: '20px' },
  blobbyDark: { bg: '#1a0d2e', card: '#241440', accent: '#7ec8a0', text: '#f0d8ff',  border: '#4a2a70',   radius: '20px' },
  modern:     { bg: '#f8f9fb', card: '#ffffff',  accent: '#059669', text: '#111827',  border: '#e2e6ec',   radius: '8px'  },
  modernDark: { bg: '#0f1117', card: '#1a1d27', accent: '#34d399', text: '#f1f3f9',  border: '#2d3148',   radius: '8px'  },
  cyber:      { bg: '#000000', card: '#080010', accent: '#00ffcc', text: '#ff00ff',  border: '#ff00ff44', radius: '0px'  },
}

function MiniPreview({ id }) {
  const p = PREVIEWS[id] || PREVIEWS.accessible
  return (
    <div style={{
      background: p.bg, border: `1px solid ${p.border}`,
      borderRadius: p.radius, padding: '10px',
      width: '100%', height: '72px',
      display: 'flex', flexDirection: 'column', gap: '5px',
      overflow: 'hidden', flexShrink: 0, pointerEvents: 'none',
    }}>
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <div style={{ width: '28px', height: '5px', background: p.accent, borderRadius: p.radius, opacity: 0.9 }} />
        <div style={{ width: '16px', height: '5px', background: p.text,   borderRadius: p.radius, opacity: 0.3 }} />
      </div>
      <div style={{
        background: p.card, border: `1px solid ${p.border}`,
        borderLeft: `2px solid ${p.accent}`, borderRadius: p.radius,
        padding: '5px 7px', flex: 1,
      }}>
        <div style={{ width: '70%', height: '4px', background: p.text, opacity: 0.7, borderRadius: '2px', marginBottom: '4px' }} />
        <div style={{ width: '50%', height: '3px', background: p.text, opacity: 0.3, borderRadius: '2px' }} />
      </div>
    </div>
  )
}

export default function ThemeScreen({ onComplete, isModal = false, currentTheme = 'accessible' }) {
  const [selected, setSelected] = useState(currentTheme || 'accessible')

  // on mount, show the current theme cleanly (no save)
  useEffect(() => {
    previewTheme(selected)
  }, [])

  // on modal close without confirming, restore the actual saved theme
  useEffect(() => {
    return () => {
      // cleanup: re-apply the confirmed theme when this component unmounts
      // without a selection (onComplete will call applyTheme if user confirms)
    }
  }, [])

  const handleSelect = (id) => {
    setSelected(id)
    previewTheme(id)  // preview only — no localStorage write
  }

  const confirm = () => {
    applyTheme(selected)   // THIS is the only place we write to localStorage
    onComplete(selected)
  }

  const inner = (
    <div style={{ maxWidth: '560px', width: '100%' }}>
      {!isModal && (
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{
              background: 'var(--green)', color: '#000',
              fontSize: '8px', fontWeight: '700',
              padding: '2px 7px', borderRadius: '2px', letterSpacing: '0.12em',
            }}>MUTUAL AID</span>
            <span style={{ color: 'var(--text3)', fontSize: '9px', letterSpacing: '0.08em' }}>PICK YOUR LOOK</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(20px, 4vw, 28px)', fontWeight: '700',
            color: 'var(--text)', letterSpacing: '-0.02em', marginBottom: '6px',
          }}>How should this look?</h1>
          <p style={{ color: 'var(--text3)', fontSize: '11px', lineHeight: 1.6 }}>
            Click a theme to preview it. Confirm with the button below.
          </p>
        </div>
      )}

      {isModal && (
        <div style={{ marginBottom: '20px' }}>
          <p style={{ color: 'var(--text)', fontSize: '15px', fontWeight: '700', fontFamily: 'var(--mono)', marginBottom: '4px' }}>
            Change Theme
          </p>
          <p style={{ color: 'var(--text3)', fontSize: '11px' }}>
            Click to preview. Hit the button below to confirm.
          </p>
        </div>
      )}

      {/* theme grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
        gap: '10px', marginBottom: '20px',
      }}>
        {Object.values(THEMES).map(theme => {
          const isSelected = selected === theme.id
          return (
            <button
              key={theme.id}
              onClick={() => handleSelect(theme.id)}
              style={{
                background: isSelected ? 'var(--bg3)' : 'transparent',
                border: `2px solid ${isSelected ? 'var(--green)' : 'var(--border)'}`,
                borderRadius: 'var(--radius, 3px)',
                padding: '10px', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', gap: '8px',
                transition: 'border-color 0.15s', textAlign: 'left',
              }}
            >
              <MiniPreview id={theme.id} />
              <div>
                <div style={{
                  color: isSelected ? 'var(--green)' : 'var(--text)',
                  fontSize: '11px', fontWeight: '700',
                  fontFamily: 'var(--mono)', marginBottom: '2px',
                }}>
                  {theme.id === 'accessible' && '♿ '}
                  {theme.label}
                </div>
                <div style={{ color: 'var(--text3)', fontSize: '10px', fontFamily: 'var(--mono)', lineHeight: 1.4 }}>
                  {theme.desc}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* accessibility note */}
      <div style={{
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderLeft: '2px solid var(--green)',
        borderRadius: 'var(--radius, 3px)', padding: '10px 14px', marginBottom: '16px',
      }}>
        <p style={{ color: 'var(--text3)', fontSize: '10px', lineHeight: 1.6, margin: 0 }}>
          <span style={{ color: 'var(--text2)' }}>♿ Visually impaired?</span>
          {' '}Select <strong style={{ color: 'var(--green)' }}>High Contrast</strong> — larger
          text, maximum contrast, screen-reader friendly.
        </p>
      </div>

      <button onClick={confirm} style={{
        width: '100%', padding: '12px',
        background: 'var(--green)', color: '#000',
        border: 'none', borderRadius: 'var(--radius, 3px)',
        cursor: 'pointer', fontSize: '13px',
        fontFamily: 'var(--mono)', fontWeight: '700',
      }}>
        Use {THEMES[selected]?.label} →
      </button>

      {isModal && (
        <button onClick={() => { previewTheme(currentTheme); onComplete(currentTheme) }} style={{
          width: '100%', marginTop: '8px', padding: '8px',
          background: 'transparent', border: 'none',
          color: 'var(--text3)', cursor: 'pointer',
          fontSize: '11px', fontFamily: 'var(--mono)',
        }}>
          Cancel — keep {THEMES[currentTheme]?.label}
        </button>
      )}
    </div>
  )

  if (isModal) {
    return (
      <div style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 200, padding: '24px', overflowY: 'auto',
      }}>
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius, 3px)', padding: '28px',
          maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto',
        }}>
          {inner}
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px', fontFamily: 'var(--mono)', overflowY: 'auto',
    }}>
      {inner}
    </div>
  )
}
