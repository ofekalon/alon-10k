import { useMemo, useState } from 'react'
import { ExerciseAnim } from '../components/ExerciseAnim'
import { EXERCISES, PATTERN_HE, getExercise, youtubeUrl } from '../data/exercises'
import type { Pattern } from '../types'

interface Props {
  exerciseId: string | null
  onOpen: (id: string) => void
  onBack: () => void
}

const FILTERS: Array<Pattern | 'all'> = ['all', 'push', 'pull', 'squat', 'hinge', 'runner_armor', 'core', 'balance', 'mobility']

export function LibraryScreen({ exerciseId, onOpen, onBack }: Props) {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<Pattern | 'all'>('all')
  const list = useMemo(
    () =>
      EXERCISES.filter((e) => (filter === 'all' || e.pattern === filter) && (!q || e.nameHe.includes(q) || e.id.includes(q))),
    [q, filter],
  )

  if (exerciseId) {
    const ex = getExercise(exerciseId)
    return (
      <div className="stack screen-enter">
        <button className="btn btn-ghost" onClick={onBack}>חזרה לספרייה</button>
        <ExerciseAnim kind={ex.anim} large />
        <section className="hero">
          <div className="kicker">{PATTERN_HE[ex.pattern]} {ex.level ? `· ${ex.level}` : ''}</div>
          <h1>{ex.nameHe}</h1>
          <p>{ex.equipmentHe ?? 'ללא ציוד מיוחד'}</p>
        </section>
        <details className="cue" open>
          <summary>הנחיות ביצוע</summary>
          <ul>{ex.cuesHe.map((c) => <li key={c}>{c}</li>)}</ul>
        </details>
        {ex.ladder ? (
          <div className="card">
            <h3>סולם התקדמות</h3>
            <div className="wrap">
              {ex.ladder.map((id) => (
                <button key={id} className={`chip ${id === ex.id ? 'on' : ''}`} onClick={() => onOpen(id)}>
                  {getExercise(id).level ?? getExercise(id).nameHe}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        <a className="btn btn-sky" href={youtubeUrl(ex.youtubeQuery)} target="_blank" rel="noreferrer">צפה בסרטון הדגמה</a>
      </div>
    )
  }

  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">ספרייה</div>
        <h1>תרגילים</h1>
        <p>אנימציות, סולמות וחלופות בלי מוט</p>
      </section>
      <input className="search" placeholder="חיפוש תרגיל" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="chips">
        {FILTERS.map((f) => (
          <button key={f} className={`chip ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'הכל' : PATTERN_HE[f]}
          </button>
        ))}
      </div>
      {list.map((ex) => (
        <button key={ex.id} className="card ex-card" style={{ width: '100%', textAlign: 'right', color: 'inherit' }} onClick={() => onOpen(ex.id)}>
          <ExerciseAnim kind={ex.anim} />
          <div>
            <strong>{ex.nameHe}</strong>
            <div className="muted small">{PATTERN_HE[ex.pattern]} {ex.level ? `· ${ex.level}` : ''}</div>
          </div>
        </button>
      ))}
    </div>
  )
}
