import { ProgressRing } from '../components/ProgressRing'
import { getWeek, PHASE_HE } from '../data/plan'
import { WEEKDAY_HE, formatHeDate, todayIso } from '../lib/dates'
import { currentWeekNumber, logForDate, streakWeeks, todayPlan, weeklyCompleted, weeklyGoal } from '../lib/engine'
import type { AppState } from '../types'

interface Props {
  state: AppState
  onStart: (min: boolean) => void
  onToggleEnduro: () => void
  onOpenWeek: () => void
}

export function TodayScreen({ state, onStart, onToggleEnduro, onOpenWeek }: Props) {
  const today = todayIso()
  const week = currentWeekNumber(state, today)
  const plan = getWeek(week)
  const day = todayPlan(state, today)
  const done = logForDate(state, today)
  const completed = weeklyCompleted(state, week)
  const goal = weeklyGoal(state)
  const beforeStart = today < state.profile.startDate
  const pill =
    day.kind.startsWith('run') ? 'pill-run' : day.kind.startsWith('strength') ? 'pill-strength' : day.kind === 'rest' ? 'pill-rest' : 'pill-walk'

  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">שבוע {week} מתוך 24 · {PHASE_HE[plan.phase]}</div>
        <h1>{beforeStart ? day.titleHe : done ? 'סיימת להיום' : day.titleHe}</h1>
        <p>
          {beforeStart ? `מתחילים ב-${formatHeDate(state.profile.startDate)}` : `${WEEKDAY_HE[new Date().getDay()]} · ${formatHeDate(today)}`}
        </p>
        <div className="wrap" style={{ marginTop: 10 }}>
          <span className={`pill ${pill}`}>{day.durationMin ? `${day.durationMin} דק׳` : 'מנוחה'}</span>
          {plan.kind === 'deload' ? <span className="pill pill-deload">שבוע הקלה</span> : null}
          {day.softened ? <span className="pill pill-walk">אחרי אנדורו</span> : null}
        </div>
        <p style={{ marginTop: 10 }}>{beforeStart ? 'אפשר כבר להציץ באימון של יום ראשון.' : day.subtitleHe}</p>
        <div className="rings">
          <ProgressRing value={completed} max={goal} label={`${completed}/${goal}`} sub="יעד השבוע" />
          <ProgressRing value={week} max={24} color="#38bdf8" label={`${week}`} sub="המסע ל-10 ק״מ" />
        </div>
      </section>

      {done ? (
        <div className="banner ok">כל הכבוד שלא ויתרת. הרצף נשמר.</div>
      ) : (
        <button className="btn btn-primary" onClick={() => onStart(false)}>
          התחל אימון
        </button>
      )}
      <button className="btn btn-amber" onClick={() => onStart(true)}>
        מצב יום עמוס (10 דקות)
      </button>
      <button className={`toggle`} onClick={onToggleEnduro}>
        <span>רכבתי אנדורו אתמול</span>
        <span className={`switch ${state.enduroYesterday ? 'on' : ''}`}><i /></span>
      </button>
      {state.enduroYesterday ? <div className="banner warn">ריצה קשה מתרככת להליכה-ריצה או ניידות.</div> : null}
      <div className="grid-2">
        <div className="stat"><b>{streakWeeks(state)}</b><span>רצף שבועי</span></div>
        <div className="stat"><b>{state.logs.filter((l) => l.status === 'done' || l.status === 'min').length}</b><span>אימונים שהושלמו</span></div>
      </div>
      <button className="btn btn-ghost" onClick={onOpenWeek}>השבוע שלי</button>
      <div className="card">
        <div className="muted small">עוגן</div>
        <strong>אחרי {state.profile.anchorHe}, אני מתאמן</strong>
      </div>
    </div>
  )
}
