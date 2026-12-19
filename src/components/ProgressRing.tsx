interface Props {
  value: number
  max: number
  size?: number
  stroke?: number
  color?: string
  label: string
  sub?: string
}

export function ProgressRing({ value, max, size = 108, stroke = 10, color = '#22c55e', label, sub }: Props) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = max <= 0 ? 0 : Math.min(1, value / max)
  return (
    <div className="ring-card">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * (1 - pct)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.4s ease' }}
        />
        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="currentColor" fontSize="18" fontWeight="800">
          {label}
        </text>
      </svg>
      {sub ? <div className="ring-label">{sub}</div> : null}
    </div>
  )
}
