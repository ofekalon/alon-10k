import { useEffect, useMemo, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { CHEERS } from './data/messages'
import { currentWeekNumber, spikeWarning, todayPlan } from './lib/engine'
import { todayIso } from './lib/dates'
import { loadState, saveState } from './lib/storage'
import { mainRunSeconds, getWeek } from './data/plan'
import { PostCheckin, PreCheckin } from './screens/Checkin'
import { LibraryScreen } from './screens/Library'
import { ComebackScreen, SafetyScreen, TestsScreen } from './screens/Misc'
import { PlanScreen } from './screens/Plan'
import { ProgressScreen } from './screens/Progress'
import { SettingsScreen } from './screens/Settings'
import { TodayScreen } from './screens/Today'
import { WorkoutScreen } from './screens/Workout'
import type { ActiveWorkout, AppState, CheckInPost, CheckInPre, ScreenId, WorkoutMode } from './types'

function parseHash(): { screen: ScreenId; week: number | null; exerciseId: string | null } {
  const raw = location.hash.replace(/^#\/?/, '')
  const [a, b] = raw.split('/')
  if (a === 'plan' && b) return { screen: 'week', week: Number(b), exerciseId: null }
  if (a === 'library' && b) return { screen: 'exercise', week: null, exerciseId: b }
  const known: ScreenId[] = ['today', 'plan', 'library', 'progress', 'settings', 'safety', 'checkin_pre', 'workout', 'checkin_post', 'tests', 'comeback']
  return { screen: (known.includes(a as ScreenId) ? a : 'today') as ScreenId, week: null, exerciseId: null }
}

function goHash(screen: ScreenId, extra?: string) {
  location.hash = extra ? `#/${screen}/${extra}` : `#/${screen}`
}

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState())
  const [route, setRoute] = useState(parseHash)
  const [workout, setWorkout] = useState<ActiveWorkout | null>(null)
  const [pre, setPre] = useState<CheckInPre | undefined>()
  const [finishedParts, setFinishedParts] = useState<{ runDone: boolean; homeDone: boolean }>({ runDone: false, homeDone: false })
  const cheer = useMemo(() => CHEERS[Math.floor(Math.random() * CHEERS.length)] ?? CHEERS[0], [route.screen])

  useEffect(() => {
    saveState(state)
    document.documentElement.classList.toggle('light', !state.profile.dark)
  }, [state])

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    if (!location.hash) goHash('today')
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const day = todayPlan(state)
  const week = currentWeekNumber(state)
  const plannedRun = day.kind === 'run_L' ? mainRunSeconds(getWeek(week).runs.run_L) : 0
  const spike = day.kind === 'run_L' ? spikeWarning(state, plannedRun) : null

  function start(min: boolean, mode: WorkoutMode) {
    const next: ActiveWorkout = {
      kind: min ? (mode === 'run' || day.kind.startsWith('run') ? (day.kind.startsWith('run') ? day.kind : 'run_A') : day.kind === 'rest' ? 'mobility' : day.kind) : day.kind === 'rest' ? (mode === 'run' ? 'run_A' : 'mobility') : day.kind,
      titleHe: min ? 'מצב יום עמוס · 10 דקות' : mode === 'run' ? 'ריצה בלבד' : mode === 'home' ? 'אימון בית בלבד' : day.titleHe,
      week,
      min,
      mode,
      startedAt: Date.now(),
    }
    setWorkout(next)
    goHash('checkin_pre')
  }

  function finishPost(post: CheckInPost) {
    if (!workout) return
    const durationSec = Math.round((Date.now() - workout.startedAt) / 1000)
    const log = {
      id: `${Date.now()}`,
      date: todayIso(),
      week,
      kind: workout.min ? ('min10' as const) : workout.kind,
      status: workout.min ? ('min' as const) : ('done' as const),
      durationSec,
      pre,
      post,
      longestRunSec: finishedParts.runDone ? durationSec : undefined,
      mode: workout.mode,
      runDone: finishedParts.runDone,
      homeDone: finishedParts.homeDone,
    }
    setState((s) => ({ ...s, logs: [...s.logs, log], enduroYesterday: false }))
    setWorkout(null)
    goHash('today')
  }

  function swapLevel(fromId: string, toId: string) {
    setState((s) => {
      const progress = s.progress.map((p) => (p.currentExerciseId === fromId ? { ...p, currentExerciseId: toId, consecutiveTopCompletions: 0 } : p))
      if (!progress.some((p) => p.currentExerciseId === toId)) {
        const from = s.progress.find((p) => p.currentExerciseId === fromId)
        if (from) progress.push({ ...from, currentExerciseId: toId, consecutiveTopCompletions: 0 })
      }
      return { ...s, progress }
    })
  }

  const hideNav = route.screen === 'workout' || route.screen === 'checkin_pre' || route.screen === 'checkin_post'

  return (
    <div className="app">
      {!hideNav ? (
        <header className="topbar">
          <div className="brand">
            <strong>אלון 10K</strong>
            <span>{state.profile.name} · מסלול {state.profile.track} ימים</span>
          </div>
          <button className="icon-btn" onClick={() => goHash('settings')} aria-label="הגדרות">⚙</button>
        </header>
      ) : null}

      {spike && route.screen === 'today' ? <div className="banner warn" style={{ marginBottom: 12 }}>{spike}</div> : null}

      {route.screen === 'today' ? (
        <TodayScreen
          state={state}
          onStart={start}
          onMode={(mode) => setState((s) => ({ ...s, lastMode: mode }))}
          onToggleEnduro={() => setState((s) => ({ ...s, enduroYesterday: !s.enduroYesterday }))}
          onOpenWeek={() => goHash('plan', String(week))}
        />
      ) : null}
      {route.screen === 'plan' || route.screen === 'week' ? (
        <PlanScreen state={state} week={route.week} onOpenWeek={(w) => goHash('plan', String(w))} onBack={() => goHash('plan')} />
      ) : null}
      {route.screen === 'library' || route.screen === 'exercise' ? (
        <LibraryScreen exerciseId={route.exerciseId} onOpen={(id) => goHash('library', id)} onBack={() => goHash('library')} />
      ) : null}
      {route.screen === 'progress' ? (
        <ProgressScreen
          state={state}
          onSettings={() => goHash('settings')}
          onSafety={() => goHash('safety')}
          onTests={() => goHash('tests')}
          onComeback={() => goHash('comeback')}
        />
      ) : null}
      {route.screen === 'settings' ? <SettingsScreen state={state} onChange={setState} onBack={() => goHash('progress')} /> : null}
      {route.screen === 'safety' ? <SafetyScreen onBack={() => goHash('progress')} /> : null}
      {route.screen === 'tests' ? <TestsScreen state={state} onSave={setState} onBack={() => goHash('progress')} /> : null}
      {route.screen === 'comeback' ? (
        <ComebackScreen
          state={state}
          onBack={() => goHash('progress')}
          onApply={(back) => {
            setState((s) => ({ ...s, profile: { ...s.profile, weekOverride: Math.max(1, week - back) } }))
            goHash('today')
          }}
        />
      ) : null}
      {route.screen === 'checkin_pre' && workout ? (
        <PreCheckin
          onSkip={() => goHash('workout')}
          onDone={(p) => {
            setPre(p)
            goHash('workout')
          }}
        />
      ) : null}
      {route.screen === 'workout' && workout ? (
        <WorkoutScreen
          state={state}
          workout={workout}
          onFinish={(parts) => {
            setFinishedParts(parts)
            goHash('checkin_post')
          }}
          onSwapLevel={swapLevel}
        />
      ) : null}
      {route.screen === 'checkin_post' && workout ? <PostCheckin min={workout.min} cheer={cheer} onDone={finishPost} /> : null}
      {(route.screen === 'workout' || route.screen === 'checkin_pre' || route.screen === 'checkin_post') && !workout ? (
        <div className="stack">
          <div className="banner warn">האימון לא פעיל. חוזרים להיום.</div>
          <button className="btn btn-primary" onClick={() => goHash('today')}>להיום</button>
        </div>
      ) : null}

      {!hideNav ? <BottomNav current={route.screen} onGo={(id) => goHash(id)} /> : null}
    </div>
  )
}
