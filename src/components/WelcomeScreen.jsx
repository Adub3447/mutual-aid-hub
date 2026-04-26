import { useState } from 'react'

const US_STATES = [
  ['AL','Alabama'],['AK','Alaska'],['AZ','Arizona'],['AR','Arkansas'],
  ['CA','California'],['CO','Colorado'],['CT','Connecticut'],['DE','Delaware'],
  ['FL','Florida'],['GA','Georgia'],['HI','Hawaii'],['ID','Idaho'],
  ['IL','Illinois'],['IN','Indiana'],['IA','Iowa'],['KS','Kansas'],
  ['KY','Kentucky'],['LA','Louisiana'],['ME','Maine'],['MD','Maryland'],
  ['MA','Massachusetts'],['MI','Michigan'],['MN','Minnesota'],['MS','Mississippi'],
  ['MO','Missouri'],['MT','Montana'],['NE','Nebraska'],['NV','Nevada'],
  ['NH','New Hampshire'],['NJ','New Jersey'],['NM','New Mexico'],['NY','New York'],
  ['NC','North Carolina'],['ND','North Dakota'],['OH','Ohio'],['OK','Oklahoma'],
  ['OR','Oregon'],['PA','Pennsylvania'],['RI','Rhode Island'],['SC','South Carolina'],
  ['SD','South Dakota'],['TN','Tennessee'],['TX','Texas'],['UT','Utah'],
  ['VT','Vermont'],['VA','Virginia'],['WA','Washington'],['WV','West Virginia'],
  ['WI','Wisconsin'],['WY','Wyoming'],['DC','Washington D.C.'],
]

// step: 'usa' | 'state' | 'zip'
export default function WelcomeScreen({ onComplete }) {
  const [step,      setStep]    = useState('usa')
  const [inUSA,     setInUSA]   = useState(null)
  const [state,     setState]   = useState('')
  const [zip,       setZip]     = useState('')
  const [zipError,  setZipError] = useState('')

  const handleUSA = (yes) => {
    setInUSA(yes)
    if (yes) setStep('state')
    else onComplete({ inUSA: false, state: null, zip: null })
  }

  const handleState = () => {
    if (!state) return
    setStep('zip')
  }

  const handleZip = () => {
    if (zip && !/^\d{5}$/.test(zip)) {
      setZipError('Enter a valid 5-digit zip code')
      return
    }
    onComplete({ inUSA: true, state, zip: zip || null })
  }

  const inputStyle = {
    background: '#07090f',
    border: '1px solid #1a2535',
    borderRadius: '3px',
    color: '#b0bccb',
    padding: '10px 14px',
    fontSize: '13px',
    fontFamily: 'monospace',
    width: '100%',
    outline: 'none',
    boxSizing: 'border-box',
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#060810',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      fontFamily: 'monospace',
    }}>
      <div style={{ maxWidth: '420px', width: '100%' }}>

        {/* logo */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{
              background: '#4aaa88', color: '#000',
              fontSize: '8px', fontWeight: '700',
              padding: '2px 7px', borderRadius: '2px', letterSpacing: '0.12em',
            }}>MUTUAL AID</span>
            <span style={{ color: '#152838', fontSize: '9px', letterSpacing: '0.08em' }}>COMMUNITY HUB</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(22px, 5vw, 32px)',
            fontWeight: '700', color: '#dcd8d0',
            letterSpacing: '-0.02em', marginBottom: '6px',
          }}>Give. Get. Connect.</h1>
          <p style={{ color: '#1e3a52', fontSize: '11px', lineHeight: 1.6 }}>
            Share resources, trade skills, and find local + national support.
          </p>
        </div>

        {/* step: are you in the USA? */}
        {step === 'usa' && (
          <div>
            <p style={{ color: '#4a6a80', fontSize: '12px', marginBottom: '20px' }}>
              First — where are you?
            </p>
            <p style={{
              color: '#dcd8d0', fontSize: '16px',
              fontWeight: '700', marginBottom: '20px',
            }}>
              Are you in the USA?
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => handleUSA(true)} style={{
                flex: 1, padding: '12px',
                background: '#4aaa8818',
                border: '1px solid #4aaa8855',
                color: '#4aaa88', borderRadius: '3px',
                cursor: 'pointer', fontSize: '13px',
                fontFamily: 'monospace', fontWeight: '700',
                transition: 'background 0.12s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#4aaa8830'}
              onMouseLeave={e => e.currentTarget.style.background = '#4aaa8818'}
              >
                Yes →
              </button>
              <button onClick={() => handleUSA(false)} style={{
                flex: 1, padding: '12px',
                background: 'transparent',
                border: '1px solid #1a2535',
                color: '#3a5a74', borderRadius: '3px',
                cursor: 'pointer', fontSize: '13px',
                fontFamily: 'monospace',
                transition: 'all 0.12s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#2a3a55'; e.currentTarget.style.color = '#6a8aa0' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#1a2535'; e.currentTarget.style.color = '#3a5a74' }}
              >
                No, I'm outside the US
              </button>
            </div>
          </div>
        )}

        {/* step: which state? */}
        {step === 'state' && (
          <div>
            <button onClick={() => setStep('usa')} style={{
              background: 'none', border: 'none',
              color: '#2a4a62', cursor: 'pointer',
              fontSize: '11px', fontFamily: 'monospace',
              marginBottom: '20px', padding: 0,
            }}>← back</button>
            <p style={{
              color: '#dcd8d0', fontSize: '16px',
              fontWeight: '700', marginBottom: '20px',
            }}>
              Which state?
            </p>
            <select
              value={state}
              onChange={e => setState(e.target.value)}
              style={{ ...inputStyle, cursor: 'pointer', marginBottom: '14px' }}
            >
              <option value="">Select a state...</option>
              {US_STATES.map(([code, name]) => (
                <option key={code} value={code}>{name}</option>
              ))}
            </select>
            <button
              onClick={handleState}
              disabled={!state}
              style={{
                width: '100%', padding: '11px',
                background: state ? '#4aaa88' : '#0c1620',
                color: state ? '#000' : '#162820',
                border: 'none', borderRadius: '3px',
                cursor: state ? 'pointer' : 'not-allowed',
                fontSize: '13px', fontFamily: 'monospace',
                fontWeight: '700', transition: 'background 0.12s',
              }}
            >
              Continue →
            </button>
          </div>
        )}

        {/* step: zip code */}
        {step === 'zip' && (
          <div>
            <button onClick={() => setStep('state')} style={{
              background: 'none', border: 'none',
              color: '#2a4a62', cursor: 'pointer',
              fontSize: '11px', fontFamily: 'monospace',
              marginBottom: '20px', padding: 0,
            }}>← back</button>
            <p style={{
              color: '#dcd8d0', fontSize: '16px',
              fontWeight: '700', marginBottom: '6px',
            }}>
              What's your zip code?
            </p>
            <p style={{ color: '#1e3a52', fontSize: '11px', marginBottom: '20px' }}>
              Optional — helps us find hyperlocal resources near you.
            </p>
            <input
              type="text"
              maxLength={5}
              placeholder="e.g. 94103"
              value={zip}
              onChange={e => { setZip(e.target.value.replace(/\D/g, '')); setZipError('') }}
              style={{ ...inputStyle, marginBottom: '8px' }}
              onKeyDown={e => e.key === 'Enter' && handleZip()}
            />
            {zipError && (
              <p style={{ color: '#c0392b', fontSize: '10px', marginBottom: '8px' }}>{zipError}</p>
            )}
            <button onClick={handleZip} style={{
              width: '100%', padding: '11px',
              background: '#4aaa88', color: '#000',
              border: 'none', borderRadius: '3px',
              cursor: 'pointer', fontSize: '13px',
              fontFamily: 'monospace', fontWeight: '700',
              transition: 'opacity 0.12s', marginBottom: '10px',
            }}>
              Find resources →
            </button>
            <button onClick={() => onComplete({ inUSA: true, state, zip: null })} style={{
              width: '100%', padding: '8px',
              background: 'transparent', color: '#2a4a62',
              border: 'none', cursor: 'pointer',
              fontSize: '11px', fontFamily: 'monospace',
            }}>
              Skip — just show state-level resources
            </button>
          </div>
        )}

        <p style={{ color: '#0e1e2e', fontSize: '10px', marginTop: '40px', textAlign: 'center' }}>
          Location is stored only in your browser. Never shared.
        </p>
      </div>
    </div>
  )
}
