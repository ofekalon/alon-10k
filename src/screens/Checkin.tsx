import { useState } from 'react'
import { JOINTS, trafficAdvice, worstTraffic } from '../data/messages'
import type { CheckInPost, CheckInPre, Traffic } from '../types'

export function PreCheckin({ onDone, onSkip }: { onDone: (pre: CheckInPre) => void; onSkip: () => void }) {
  const [energy, setEnergy] = useState<1 | 2 | 3 | 4 | 5>(3)
  const [sleep, setSleep] = useState<CheckInPre['sleep']>('ok')
  const [joints, setJoints] = useState<Record<string, Traffic>>(Object.fromEntries(JOINTS.map((j) => [j.id, 'green'])))
  const worst = worstTraffic(joints)
  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">לפני האימון</div>
        <h1>איך אתה מרגיש?</h1>
      </section>
      <div className="card">
        <strong>אנרגיה</strong>
        <div className="rpe" style={{ marginTop: 8 }}>
          {([1, 2, 3, 4, 5] as const).map((n) => (
            <button key={n} className={energy === n ? 'on' : ''} onClick={() => setEnergy(n)}>{n}</button>
          ))}
        </div>
      </div>
      <div className="chips">
        {(['good', 'ok', 'poor'] as const).map((s) => (
          <button key={s} className={`chip ${sleep === s ? 'on' : ''}`} onClick={() => setSleep(s)}>
            {s === 'good' ? 'שינה טובה' : s === 'ok' ? 'שינה בינונית' : 'שינה חלשה'}
          </button>
        ))}
      </div>
      {JOINTS.map((j) => (
        <div className="card" key={j.id}>
          <strong>{j.he}</strong>
          <div className="traffic" style={{ marginTop: 8 }}>
            {(['green', 'yellow', 'red'] as Traffic[]).map((t) => (
              <button key={t} className={`t-${t} ${joints[j.id] === t ? 'on' : ''}`} onClick={() => setJoints({ ...joints, [j.id]: t })}>
                {t === 'green' ? 'ירוק' : t === 'yellow' ? 'צהוב' : 'אדום'}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className={`banner ${worst === 'red' ? 'danger' : worst === 'yellow' ? 'warn' : 'ok'}`}>{trafficAdvice(worst)}</div>
      {energy <= 2 || sleep === 'poor' ? <div className="banner warn">אנרגיה נמוכה — אפשר גרסה קלה או 10 דקות.</div> : null}
      <button className="btn btn-primary" onClick={() => onDone({ energy, sleep, joints })}>להמשיך לאימון</button>
      <button className="btn btn-ghost" onClick={onSkip}>לדלג</button>
    </div>
  )
}

export function PostCheckin({
  min,
  cheer,
  onDone,
}: {
  min: boolean
  cheer: string
  onDone: (post: CheckInPost) => void
}) {
  const [rpe, setRpe] = useState(4)
  const [joints, setJoints] = useState<Record<string, Traffic>>(Object.fromEntries(JOINTS.map((j) => [j.id, 'green'])))
  const [note, setNote] = useState('')
  const [km, setKm] = useState('')
  const worst = worstTraffic(joints)
  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">סיכום</div>
        <h1>{min ? 'גם 10 דקות בונות הרגל' : 'כל הכבוד! סיימת'}</h1>
        <p>{cheer}</p>
      </section>
      <div className="card">
        <strong>מאמץ RPE</strong>
        <div className="rpe" style={{ marginTop: 8 }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <button key={n} className={rpe === n ? 'on' : ''} onClick={() => setRpe(n)}>{n}</button>
          ))}
        </div>
      </div>
      {JOINTS.map((j) => (
        <div className="card" key={j.id}>
          <strong>{j.he}</strong>
          <div className="traffic" style={{ marginTop: 8 }}>
            {(['green', 'yellow', 'red'] as Traffic[]).map((t) => (
              <button key={t} className={`t-${t} ${joints[j.id] === t ? 'on' : ''}`} onClick={() => setJoints({ ...joints, [j.id]: t })}>
                {t === 'green' ? 'ירוק' : t === 'yellow' ? 'צהוב' : 'אדום'}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className={`banner ${worst === 'red' ? 'danger' : worst === 'yellow' ? 'warn' : 'ok'}`}>{trafficAdvice(worst)}</div>
      <input className="search" placeholder="מרחק בק״מ, אם מדדת" value={km} onChange={(e) => setKm(e.target.value)} />
      <textarea className="search" style={{ minHeight: 80, padding: 12 }} placeholder="הערה" value={note} onChange={(e) => setNote(e.target.value)} />
      <button
        className="btn btn-primary"
        onClick={() =>
          onDone({
            rpe,
            joints,
            completed: min ? 'min' : 'full',
            note,
            distanceKm: km ? Number(km) : undefined,
          })
        }
      >
        לשמור סיכום
      </button>
    </div>
  )
}
