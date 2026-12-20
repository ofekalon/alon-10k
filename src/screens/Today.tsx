import { useMemo, useState } from 'react'
import { ModeSelector } from '../components/ModeSelector'
import { ProgressRing } from '../components/ProgressRing'
import { getExercise } from '../data/exercises'
import { flattenRun, getWeek, PHASE_HE } from '../data/plan'
import { WEEKDAY_HE, formatHeDate, todayIso } from '../lib/dates'
import {
  currentWeekNumber,
  durationForMode,
  homeItemsFor,
  partsForDate,
  runSegmentsFor,
  streakWeeks,
  todayPlan,
  weeklyCompleted,
  weeklyGoal,
} from '../lib/engine'
import type { AppState, WorkoutMode } from '../types'

interface Props {
  state: AppState
  onStart: (min: boolean, mode: WorkoutMode) => void
  onMode: (mode: WorkoutMode) => void
  onToggleEnduro: () => void
  onOpenWeek: () => void
}

function phaseColor(type: string): string {
  if (type === 'run' || type === 'stride' || type === 'tempo') return 'run'
  if (type === 'walk' || type === 'walk_fast') return 'walk'
  if (type === 'warmup' || type === 'cooldown') return 'warm'
  return 'rest'
}

export function TodayScreen({ state, onStart, onMode, onToggleEnduro, onOpenWeek }: Props) {
  const today = todayIso()
  const week = currentWeekNumber(state, today)
  const plan = getWeek(week)
  const day = todayPlan(state, today)
  const parts = partsForDate(state, today)
  const completed = weeklyCompleted(state, week)
  const goal = weeklyGoal(state)
  const beforeStart = today < state.profile.startDate
  const [mode, setMode] = useState<WorkoutMode>(state.lastMode)

  const durations = useMemo(
    () => ({
      run: durationForMode(state, day.kind, 'run', false),
      home: durationForMode(state, day.kind, 'home', false),
      both: durationForMode(state, day.kind, 'both', false),
    }),
    [state, day.kind],
  )

  const runSegs = useMemo(
    () => (day.kind.startsWith('run') || mode !== 'home' ? runSegmentsFor(state, day.kind.startsWith('run') ? day.kind : 'run_A', false, Boolean(day.softened)) : []),
    [state, day, mode],
  )
  const homeItems = useMemo(() => homeItemsFor(state, day.kind, false), [state, day.kind])
  const session = day.kind === 'run_B' ? plan.runs.run_B : day.kind === 'run_L' ? plan.runs.run_L : plan.runs.run_A
  const showRun = mode !== 'home'
  const showHome = mode !== 'run'

  function changeMode(next: WorkoutMode) {
    setMode(next)
    onMode(next)
  }

  return (
    <div className="stack screen-enter">
      <section className="hero">
        <div className="kicker">שבוע {week} מתוך 24 · {PHASE_HE[plan.phase]}</div>
        <h1>{beforeStart ? day.titleHe : parts.run || parts.home ? 'היום כבר בתנועה' : day.titleHe}</h1>
        <p>
          {beforeStart ? `מתחילים ב-${formatHeDate(state.profile.startDate)}` : `${WEEKDAY_HE[new Date().getDay()]} · ${formatHeDate(today)}`}
        </p>
        <div className="wrap" style={{ marginTop: 10 }}>
          <span className="pill pill-run">{durations[mode]} דק׳</span>
          {plan.kind === 'deload' ? <span className="pill pill-deload">שבוע הקלה</span> : null}
          {day.softened ? <span className="pill pill-walk">אחרי אנדורו</span> : null}
          {parts.run ? <span className="pill pill-run">ריצה הושלמה</span> : null}
          {parts.home ? <span className="pill pill-strength">בית הושלם</span> : null}
        </div>
        <p style={{ marginTop: 10 }}>{day.subtitleHe}</p>
        <div className="rings">
          <ProgressRing value={completed} max={goal} label={`${completed}/${goal}`} sub="יעד השבוע" />
          <ProgressRing value={week} max={24} color="#38bdf8" label={`${week}`} sub="המסע ל-10 ק״מ" />
        </div>
      </section>

      <ModeSelector value={mode} onChange={changeMode} durations={durations} />

      {showRun ? (
        <section className="card">
          <div className="kicker run">תצוגה לפני ריצה</div>
          <h2 style={{ margin: '6px 0 10px' }}>{day.kind.startsWith('run') ? session.summaryHe : 'ריצה קלה אופציונלית'}</h2>
          <div className="timeline">
            {runSegs.map((s, i) => (
              <i key={`${s.labelHe}-${i}`} className={phaseColor(s.type)} style={{ flex: Math.max(1, s.seconds) }} title={s.labelHe} />
            ))}
          </div>
          <div className="timeline-legend">
            <span className="dot run">ריצה</span>
            <span className="dot walk">הליכה</span>
            <span className="dot warm">חימום / שחרור</span>
          </div>
          <p className="muted small" style={{ marginTop: 8 }}>
            {day.kind.startsWith('run')
              ? flattenRun(session, false).length
                ? session.summaryHe
                : session.summaryHe
              : 'יום בלי ריצה מתוכננת — אפשר ריצה קלה של כ-12 דקות.'}
          </p>
          <div className="pace-guide">
            <strong>מבחן הדיבור</strong>
            <p>ריצה קלה: אפשר לדבר במשפטים שלמים. אם אתה מתנשף — האט או עבור להליכה. הליכה להתאוששות: נשימה רגועה, צעד נוח.</p>
          </div>
        </section>
      ) : null}

      {showHome ? (
        <section className="card">
          <div className="kicker home">אימון בית</div>
          <h2 style={{ margin: '6px 0 10px' }}>{homeItems.length} תרגילים</h2>
          <ol className="preview-list">
            {homeItems.map((item) => (
              <li key={item.exerciseId}>
                <strong>{getExercise(item.exerciseId).nameHe}</strong>
                <span>{item.sets} סטים</span>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <button className="btn btn-primary" onClick={() => onStart(false, mode)}>
        התחל {mode === 'run' ? 'ריצה' : mode === 'home' ? 'אימון בית' : 'אימון מלא'}
      </button>
      <button className="btn btn-amber" onClick={() => onStart(true, mode)}>
        מצב יום עמוס (10 דקות)
      </button>
      <button className="toggle" onClick={onToggleEnduro}>
        <span>רכבתי אנדורו אתמול</span>
        <span className={`switch ${state.enduroYesterday ? 'on' : ''}`}><i /></span>
      </button>
      {state.enduroYesterday ? <div className="banner warn">ריצה קשה מתרככת להליכה-ריצה או ניידות.</div> : null}
      <div className="grid-2">
        <div className="stat"><b className="num">{streakWeeks(state)}</b><span>רצף שבועי</span></div>
        <div className="stat"><b className="num">{state.logs.filter((l) => l.status === 'done' || l.status === 'min').length}</b><span>אימונים שהושלמו</span></div>
      </div>
      <button className="btn btn-ghost" onClick={onOpenWeek}>השבוע שלי</button>
      <div className="card">
        <div className="muted small">עוגן</div>
        <strong>אחרי {state.profile.anchorHe}, אני מתאמן</strong>
      </div>
    </div>
  )
}
