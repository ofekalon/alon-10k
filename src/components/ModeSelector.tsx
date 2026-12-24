import type { WorkoutMode } from '../types'

const MODES: { id: WorkoutMode; title: string; sub: string }[] = [
  { id: 'run', title: 'ריצה בלבד', sub: 'חימום, אינטרוולים, שחרור' },
  { id: 'home', title: 'אימון בית בלבד', sub: 'קליסטניקס, ניידות, שריון רץ' },
  { id: 'both', title: 'שניהם', sub: 'ריצה ואז אימון בית' },
]

interface Props {
  value: WorkoutMode
  onChange: (mode: WorkoutMode) => void
  durations: Record<WorkoutMode, number>
}

export function ModeSelector({ value, onChange, durations }: Props) {
  return (
    <div className="mode-selector" role="radiogroup" aria-label="בחירת סוג אימון">
      {MODES.map((m) => (
        <button
          key={m.id}
          role="radio"
          aria-checked={value === m.id}
          className={`mode-card ${value === m.id ? 'on' : ''} mode-${m.id}`}
          onClick={() => onChange(m.id)}
        >
          <strong>{m.title}</strong>
          <span>{m.sub}</span>
          <b className="num">{durations[m.id]} דק׳</b>
        </button>
      ))}
    </div>
  )
}
