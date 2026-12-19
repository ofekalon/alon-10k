import { ProgressRing } from '../components/ProgressRing'
import { TESTS } from '../data/tests'
import { adherencePct, currentWeekNumber, longestRunLast30, streakWeeks, weeklyCompleted, weeklyGoal } from '../lib/engine'
import { formatMinutes } from '../lib/dates'
import type { AppState } from '../types'

interface Props {
  state: AppState
  onSettings: () => void
  onSafety: () => void
  onTests: () => void
  onComeback: () => void
}

export function ProgressScreen({ state, onSettings, onSafety, onTests, onComeback }: Props) {
  const week = currentWeekNumber(state)
  const longest = longestRunLast30(state)
  const done = state.logs.filter((l) => l.status === 'done' || l.status === 'min').length
  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">התקדמות</div>
        <h1>המספרים שלך</h1>
        <div className="rings">
          <ProgressRing value={weeklyCompleted(state, week)} max={weeklyGoal(state)} label={`${weeklyCompleted(state, week)}/${weeklyGoal(state)}`} sub="השבוע" />
          <ProgressRing value={adherencePct(state)} max={100} color="#a78bfa" label={`${adherencePct(state)}%`} sub="התמדה" />
        </div>
      </section>
      <div className="grid-2">
        <div className="stat"><b>{streakWeeks(state)}</b><span>רצף שבועי + יום חסד</span></div>
        <div className="stat"><b>{done}</b><span>אימונים</span></div>
        <div className="stat"><b>{formatMinutes(longest.seconds)}</b><span>ריצה ארוכה ב-30 יום</span></div>
        <div className="stat"><b>85–105</b><span>גרם חלבון ביום</span></div>
      </div>
      <div className="banner warn">כלל 10%: לא לקפוץ ביותר מ-10% מהריצה הארוכה ב-30 הימים האחרונים.</div>
      <div className="card">
        <h3>חלבון לאלון</h3>
        <p className="muted">כ-25–35 גרם בארוחה, 3–4 ארוחות. יעד יומי 85–105 גרם.</p>
      </div>
      <button className="btn btn-ghost" onClick={onTests}>מבחנים</button>
      <button className="btn btn-ghost" onClick={onComeback}>חזרתי אחרי הפסקה</button>
      <button className="btn btn-ghost" onClick={onSafety}>בטיחות ודגלים אדומים</button>
      <button className="btn btn-primary" onClick={onSettings}>הגדרות</button>
      <div className="card">
        <h3>מבחנים אחרונים</h3>
        {state.tests.length === 0 ? <p className="muted">עדיין אין תוצאות. אפשר לרשום במסך המבחנים.</p> : null}
        {state.tests.slice(-4).map((t) => (
          <div key={`${t.testId}-${t.date}`} className="row" style={{ justifyContent: 'space-between' }}>
            <span>{TESTS.find((x) => x.id === t.testId)?.nameHe ?? t.testId}</span>
            <strong>{t.value} {t.unit}</strong>
          </div>
        ))}
      </div>
    </div>
  )
}
