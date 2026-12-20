import { useMemo, useState } from 'react'
import { FormGuide } from '../components/FormGuide'
import { YoutubeDemo } from '../components/YoutubeDemo'
import { EXERCISES, PATTERN_HE, getExercise, youtubeIdFor } from '../data/exercises'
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
        <section className="hero">
          <div className="kicker">{PATTERN_HE[ex.pattern]} {ex.level ? `· ${ex.level}` : ''}</div>
          <h1>{ex.nameHe}</h1>
          <p>{ex.equipmentHe ?? 'ללא ציוד מיוחד'}</p>
        </section>
        <YoutubeDemo exerciseId={ex.id} titleHe={ex.nameHe} />
        <FormGuide exercise={ex} onSwapLevel={(_, toId) => onOpen(toId)} />
      </div>
    )
  }

  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">ספרייה</div>
        <h1>תרגילים</h1>
        <p>הדגמות וידאו, הנחיות ביצוע וסולמות התקדמות.</p>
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
        <button key={ex.id} className="card ex-card" onClick={() => onOpen(ex.id)}>
          <div className="ex-thumb">
            <img src={`https://i.ytimg.com/vi/${youtubeIdFor(ex.id)}/hqdefault.jpg`} alt="" />
          </div>
          <div>
            <strong>{ex.nameHe}</strong>
            <div className="muted small">{PATTERN_HE[ex.pattern]} {ex.level ? `· ${ex.level}` : ''}</div>
          </div>
        </button>
      ))}
    </div>
  )
}
