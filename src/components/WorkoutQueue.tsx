import type { QueueStep } from '../types'

const STATUS_HE = {
  completed: 'הושלם',
  current: 'עכשיו',
  skipped: 'דולג',
  upcoming: 'בהמשך',
} as const

interface Props {
  open: boolean
  steps: QueueStep[]
  onClose: () => void
  onJump: (index: number) => void
}

export function WorkoutQueue({ open, steps, onClose, onJump }: Props) {
  if (!open) return null
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2>רשימת התרגילים באימון</h2>
          <button className="icon-btn" onClick={onClose} aria-label="סגור">✕</button>
        </div>
        <div className="queue-list">
          {steps.map((step, i) => (
            <button key={step.id} className={`queue-item status-${step.status}`} onClick={() => onJump(i)}>
              <span className={`badge badge-${step.status}`}>{STATUS_HE[step.status]}</span>
              <span>
                <strong>{step.titleHe}</strong>
                {step.subtitleHe ? <small>{step.subtitleHe}</small> : null}
              </span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  )
}
