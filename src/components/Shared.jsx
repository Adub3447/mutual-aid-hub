export function Tag({ label, color }) {
  return (
    <span
      className="tag"
      style={color ? {
        background: color + '18',
        color: color + 'bb',
        borderColor: color + '30',
      } : {}}
    >
      {label}
    </span>
  )
}

export function Pill({ label, active, color, onClick }) {
  return (
    <button
      className="pill"
      onClick={onClick}
      style={active ? {
        background:   color ? color + '1a' : '#14202e',
        borderColor:  color ? color + '55' : '#2a3a55',
        color:        color || '#b0bcc8',
      } : {}}
    >
      {label}
    </button>
  )
}
