import { DELOAD_WEEKS, getWeek, MILESTONE_WEEKS, PHASE_HE, WEEKS } from '../data/plan'
import { WEEKDAY_HE, formatHeDate } from '../lib/dates'
import { buildWeek, currentWeekNumber, weeklyCompleted, weeklyGoal } from '../lib/engine'
import type { AppState } from '../types'

interface Props {
  state: AppState
  week: number | null
  onOpenWeek: (week: number) => void
  onBack: () => void
}

export function PlanScreen({ state, week, onOpenWeek, onBack }: Props) {
  const current = currentWeekNumber(state)
  if (week) {
    const plan = getWeek(week)
    const days = buildWeek(state, week)
    return (
      <div className="stack screen-enter">
        <button className="btn btn-ghost" onClick={onBack}>חזרה למפה</button>
        <section className="hero">
          <div className="kicker">שלב {plan.phase} · {PHASE_HE[plan.phase]}</div>
          <h1>שבוע {week}</h1>
          <p>{plan.weeklyRunHe} · {plan.strengthLevelHint}</p>
          {plan.milestoneHe ? <div className="banner ok" style={{ marginTop: 10 }}>{plan.milestoneHe}</div> : null}
        </section>
        {days.map((d) => (
          <div className="card" key={d.date}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <strong>{WEEKDAY_HE[d.weekday]} · {formatHeDate(d.date)}</strong>
              <span className={`pill ${d.kind.startsWith('run') ? 'pill-run' : d.kind.startsWith('strength') ? 'pill-strength' : d.kind === 'rest' ? 'pill-rest' : 'pill-walk'}`}>
                {d.optional ? 'אופציונלי' : d.kind === 'rest' ? 'מנוחה' : 'אימון'}
              </span>
            </div>
            <div style={{ marginTop: 6 }}>{d.titleHe}</div>
            <div className="muted small">{d.subtitleHe}</div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">מפת הדרך</div>
        <h1>24 שבועות ל-10 ק״מ</h1>
        <p>אתה בשבוע {current} — עוד {Math.max(0, 24 - current)} שבועות ליעד</p>
      </section>
      {[1, 2, 3, 4].map((phase) => (
        <div className="card" key={phase}>
          <h3>שלב {phase} · {PHASE_HE[phase as 1 | 2 | 3 | 4]}</h3>
          <div className="week-strip">
            {WEEKS.filter((w) => w.phase === phase).map((w) => {
              const done = weeklyCompleted(state, w.week) >= weeklyGoal(state)
              return (
                <button
                  key={w.week}
                  className={`week-dot p${w.phase} ${DELOAD_WEEKS.includes(w.week) ? 'deload' : ''} ${w.week === current ? 'now' : ''} ${done ? 'done' : ''}`}
                  onClick={() => onOpenWeek(w.week)}
                >
                  {w.week}
                </button>
              )
            })}
          </div>
          <div className="wrap" style={{ marginTop: 8 }}>
            {WEEKS.filter((w) => w.phase === phase && DELOAD_WEEKS.includes(w.week)).map((w) => (
              <span key={`d-${w.week}`} className="pill pill-deload">{w.week}: הקלה</span>
            ))}
            {WEEKS.filter((w) => w.phase === phase && MILESTONE_WEEKS[w.week]).map((w) => (
              <span key={`m-${w.week}`} className="pill pill-run">{w.week}: {MILESTONE_WEEKS[w.week]}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
