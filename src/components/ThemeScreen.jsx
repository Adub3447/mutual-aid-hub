import { useState, useEffect } from 'react'
import { THEMES, applyTheme } from '../lib/themes'

const PREVIEWS = {
  default:    { bg: '#060810', card: '#0b0e18', accent: '#4aaa88', text: '#dcd8d0', border: '#111928', radius: '3px' },
  accessible: { bg: '#000000', card: '#0a0a0a', accent: '#00ff88', text: '#ffffff', border: '#ffffff', radius: '4px' },
  blobby:     { bg: '#fdf6ff', card: '#f3eaff', accent: '#7ec8a0', text: '#2d1b4e', border: '#d4b8f0', radius: '20px' },
  modern:     { bg: '#f8f9fb', card: '#ffffff', accent: '#059669', text: '#111827', border: '#e2e6ec', radius: '8px' },
  cyber:      { bg: '#000000', card: '#080010', accent: '#00ffcc', text: '#ff00ff', border: '#ff00ff44', radius: '0px' },
}

function MiniPreview({ id }) {
  const p = PREVIEWS[id]
  return (
    <div style={{
      background: p.bg,
      border: `1px solid ${p.border}`,
      borderRadius: p.radius,
      padding: '10px',
      width: '100%',
      height: '72px',
      display: 'flex',
      flexDirection: 'column',
      gap: '5px',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      {/* fake header bar */}
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <div style={{ width: '28px', height: '5px', background: p.accent, borderRadius: p.radius, opacity: 0.9 }} />
        <div style={{ width: '16px', height: '5px', background: p.text, borderRadius: p.radius, opacity: 0.3 }} />
      </div>
      {/* fake card */}
      <div style={{
        background: p.card,
        border: `1px solid ${p.border}`,
        borderLeft: `2px solid ${p.accent}`,
        borderRadius: p.radius,
        padding: '5px 7px',
        flex: 1,
      }}>
        <div style={{ width: '70%', height: '4px', background: p.text, opacity: 0.7, borderRadius: '2px', marginBottom: '4px' }} />
        <div style={{ width: '50%', height: '3px', background: p.text, opacity: 0.3, borderRadius: '2px' }} />
      </div>
    </div>
  )
}

export default function ThemeScreen({ onComplete }) {
  const [selected, setSelected] = useState('default')
  const [hovered,  setHovered]  = useState(null)

  // preview theme on hover
  useEffect(() => {
    if (hovered) applyTheme(hovered)
    else         applyTheme(selected)
  }, [hovered, selected])

  const confirm = () => {
    applyTheme(selected)
    onComplete(selected)
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      fontFamily: 'var(--mono)',
      transition: 'background 0.3s',
    }}>
      <div style={{ maxWidth: '520px', width: '100%' }}>

        <div style={{ marginBottom: '36px' }}>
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
          }}>
            How should this look?
          </h1>
          <p style={{ color: 'var(--text3)', fontSize: '11px', lineHeight: 1.6 }}>
            Hover to preview. You can always change this later.
          </p>
        </div>

        {/* theme grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
          gap: '12px',
          marginBottom: '28px',
        }}>
          {Object.values(THEMES).map(theme => {
            const isSelected = selected === theme.id
            const p = PREVIEWS[theme.id]
            return (
              <button
                key={theme.id}
                onClick={() => setSelected(theme.id)}
                onMouseEnter={() => setHovered(theme.id)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: isSelected ? 'var(--bg2)' : 'transparent',
                  border: `2px solid ${isSelected ? 'var(--green)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius, 3px)',
                  padding: '12px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  transition: 'border-color 0.15s',
                  textAlign: 'left',
                }}
              >
                <MiniPreview id={theme.id} />
                <div>
                  <div style={{
                    color: isSelected ? 'var(--green)' : 'var(--text)',
                    fontSize: '12px', fontWeight: '700',
                    fontFamily: 'var(--mono)', marginBottom: '2px',
                  }}>
                    {theme.id === 'accessible' && '♿ '}
                    {theme.label}
                  </div>
                  <div style={{
                    color: 'var(--text3)', fontSize: '10px',
                    fontFamily: 'var(--mono)', lineHeight: 1.4,
                  }}>
                    {theme.desc}
                  </div>
                </div>
                {isSelected && (
                  <div style={{
                    width: '100%', height: '2px',
                    background: 'var(--green)', borderRadius: '2px',
                  }} />
                )}
              </button>
            )
          })}
        </div>

        {/* accessibility note */}
        <div style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius, 3px)',
          padding: '12px 14px',
          marginBottom: '20px',
        }}>
          <p style={{ color: 'var(--text3)', fontSize: '10px', lineHeight: 1.6, margin: 0 }}>
            <span style={{ color: 'var(--text2)' }}>♿ Visually impaired?</span>
            {' '}Select <strong style={{ color: 'var(--green)' }}>High Contrast</strong> for
            larger text, maximum contrast, and screen-reader friendly layout.
            All themes work with keyboard navigation and screen readers.
          </p>
        </div>

        <button
          onClick={confirm}
          style={{
            width: '100%', padding: '12px',
            background: 'var(--green)', color: '#000',
            border: 'none', borderRadius: 'var(--radius, 3px)',
            cursor: 'pointer', fontSize: '13px',
            fontFamily: 'var(--mono)', fontWeight: '700',
          }}
        >
          Use {THEMES[selected].label} →
        </button>

        <p style={{ color: 'var(--text3)', fontSize: '10px', marginTop: '12px', textAlign: 'center' }}>
          Theme is saved in your browser. Change anytime from the header.
        </p>
      </div>
    </div>
  )
}
