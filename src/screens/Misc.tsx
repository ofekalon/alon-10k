import { useState } from 'react'
import { SAFETY_SEE, SAFETY_STOP } from '../data/messages'
import { TESTS } from '../data/tests'
import { daysSinceLast } from '../lib/engine'
import { todayIso } from '../lib/dates'
import type { AppState } from '../types'

export function SafetyScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="stack screen-enter">
      <button className="btn btn-ghost" onClick={onBack}>חזרה</button>
      <section className="hero">
        <div className="kicker">בטיחות</div>
        <h1>האפליקציה מאמנת, לא מאבחנת</h1>
      </section>
      <div className="banner danger">לעצור מיד ולפנות לעזרה רפואית:</div>
      {SAFETY_STOP.map((s) => <div className="card" key={s}>{s}</div>)}
      <div className="banner warn">לפנות לפיזיותרפיסט או רופא:</div>
      {SAFETY_SEE.map((s) => <div className="card" key={s}>{s}</div>)}
      <div className="card">לפני שמתחילים: אם יש מחלת לב, לחץ דם לא מאוזן, סוכרת, כאבים בחזה או שלא התאמנת שנים — כדאי להתייעץ עם רופא.</div>
    </div>
  )
}

export function TestsScreen({ state, onSave, onBack }: { state: AppState; onSave: (next: AppState) => void; onBack: () => void }) {
  const [vals, setVals] = useState<Record<string, string>>({})
  return (
    <div className="stack screen-enter">
      <button className="btn btn-ghost" onClick={onBack}>חזרה</button>
      <section className="hero"><h1>מבחנים</h1><p>שבוע 0, 6, 12, 18, 24</p></section>
      {TESTS.map((t) => (
        <div className="card" key={t.id}>
          <strong>{t.nameHe}</strong>
          <input className="search" style={{ marginTop: 8 }} placeholder={t.unit} value={vals[t.id] ?? ''} onChange={(e) => setVals({ ...vals, [t.id]: e.target.value })} />
        </div>
      ))}
      <button
        className="btn btn-primary"
        onClick={() => {
          const next = { ...state, tests: [...state.tests] }
          for (const t of TESTS) {
            const v = Number(vals[t.id])
            if (!Number.isFinite(v) || vals[t.id] === '') continue
            next.tests.push({ date: todayIso(), week: 0, testId: t.id, value: v, unit: t.unit })
          }
          onSave(next)
          onBack()
        }}
      >
        לשמור מבחנים
      </button>
    </div>
  )
}

export function ComebackScreen({ state, onApply, onBack }: { state: AppState; onApply: (weeksBack: number) => void; onBack: () => void }) {
  const gap = daysSinceLast(state) ?? 0
  const rec = gap > 10 ? 2 : gap >= 4 ? 1 : 0
  return (
    <div className="stack screen-enter">
      <button className="btn btn-ghost" onClick={onBack}>חזרה</button>
      <section className="hero">
        <h1>הפסקה היא חלק מהדרך</h1>
        <p>{gap ? `עברו ${gap} ימים מהאימון האחרון.` : 'עדיין אין אימונים רשומים.'}</p>
      </section>
      <div className="banner ok">מה שקובע זה לחזור. שבוע חדש, לא מתחילים מאפס.</div>
      <button className="btn btn-primary" onClick={() => onApply(rec)}>לחזור {rec ? `${rec} שבוע${rec > 1 ? 'ות' : ''} אחורה` : 'כרגיל'}</button>
    </div>
  )
}
