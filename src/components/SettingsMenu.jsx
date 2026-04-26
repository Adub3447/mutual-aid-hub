import { useState, useRef, useEffect } from 'react'
import { THEMES } from '../lib/themes'
import { STATE_NAMES } from '../lib/stateOrgs'

export default function SettingsMenu({ location, theme, onChangeTheme, onChangeLocation, onRestart }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const locationLabel = location?.inUSA
    ? [location.zip, location.state ? STATE_NAMES[location.state] : null]
        .filter(Boolean).join(', ') || 'USA'
    : 'Outside US'

  const menuItem = (icon, label, sublabel, onClick) => (
    <button
      onClick={() => { setOpen(false); onClick() }}
      style={{
        width: '100%', background: 'none',
        border: 'none', borderBottom: '1px solid var(--border)',
        padding: '10px 14px', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '10px',
        textAlign: 'left', transition: 'background 0.1s',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg3)'}
      onMouseLeave={e => e.currentTarget.style.background = 'none'}
    >
      <span style={{ fontSize: '14px', flexShrink: 0 }}>{icon}</span>
      <div>
        <div style={{ color: 'var(--text)', fontSize: '11px', fontFamily: 'var(--mono)', fontWeight: '600' }}>
          {label}
        </div>
        {sublabel && (
          <div style={{ color: 'var(--text3)', fontSize: '10px', fontFamily: 'var(--mono)', marginTop: '1px' }}>
            {sublabel}
          </div>
        )}
      </div>
    </button>
  )

  return (
    <div ref={ref} style={{ position: 'fixed', top: '14px', left: '14px', zIndex: 300 }}>
      {/* hamburger */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Settings menu"
        style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius, 3px)',
          width: '34px', height: '34px', cursor: 'pointer',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '4px',
          transition: 'border-color 0.12s',
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--green)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: '14px', height: '2px',
            background: open ? 'var(--green)' : 'var(--text2)',
            borderRadius: '2px', transition: 'all 0.15s',
            transform: open
              ? i === 0 ? 'translateY(6px) rotate(45deg)'
              : i === 2 ? 'translateY(-6px) rotate(-45deg)'
              : 'scaleX(0)'
              : 'none',
          }} />
        ))}
      </button>

      {/* dropdown */}
      {open && (
        <div style={{
          position: 'absolute', top: '42px', left: 0,
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius, 3px)', minWidth: '210px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)', overflow: 'hidden',
        }}>
          <div style={{
            padding: '8px 14px', borderBottom: '1px solid var(--border)',
            color: 'var(--text3)', fontSize: '9px', fontFamily: 'var(--mono)',
            textTransform: 'uppercase', letterSpacing: '0.1em',
          }}>Settings</div>

          {menuItem('🎨', 'Change Theme',    `Current: ${THEMES[theme]?.label || 'Default'}`, onChangeTheme)}
          {menuItem('📍', 'Change Location', locationLabel, onChangeLocation)}
          {menuItem('↩', 'Start Over',      'Reset location + theme', onRestart)}

          <div style={{ padding: '8px 14px' }}>
            <p style={{ color: 'var(--text3)', fontSize: '9px', fontFamily: 'var(--mono)', margin: 0 }}>
              Data stored in your browser only.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
