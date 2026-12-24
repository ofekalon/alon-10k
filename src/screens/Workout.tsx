import { useEffect, useMemo, useRef, useState } from 'react'
import { FormGuide } from '../components/FormGuide'
import { MusicBar } from '../components/MusicBar'
import { WorkoutQueue } from '../components/WorkoutQueue'
import { YoutubeDemo } from '../components/YoutubeDemo'
import { getExercise } from '../data/exercises'
import { keepAwake, phaseBeep, unlockAudio, vibrate } from '../lib/audio'
import { formatClock } from '../lib/dates'
import { homeItemsFor, runSegmentsFor } from '../lib/engine'
import { phaseSpeech, speakHe } from '../lib/speech'
import type { ActiveWorkout, AppState, MusicMode, QueueStep, StepStatus } from '../types'

interface Seg {
  type: string
  seconds: number
  labelHe: string
  index: number
  total: number
  round?: number
  rounds?: number
}

interface Props {
  state: AppState
  workout: ActiveWorkout
  onFinish: (parts: { runDone: boolean; homeDone: boolean }) => void
  onSwapLevel: (fromId: string, toId: string) => void
}

export function WorkoutScreen({ state, workout, onFinish, onSwapLevel }: Props) {
  const includeRun = workout.mode !== 'home'
  const includeHome = workout.mode !== 'run'
  const [part, setPart] = useState<'run' | 'home'>(includeRun ? 'run' : 'home')

  if (includeRun && part === 'run') {
    return (
      <RunPlayer
        state={state}
        workout={workout}
        onFinish={() => {
          if (includeHome) setPart('home')
          else onFinish({ runDone: true, homeDone: false })
        }}
      />
    )
  }

  return (
    <HomePlayer
      state={state}
      workout={workout}
      onFinish={() => onFinish({ runDone: includeRun, homeDone: true })}
      onSwapLevel={onSwapLevel}
    />
  )
}

function phaseClass(type: string): string {
  if (type === 'run' || type === 'stride' || type === 'tempo') return 'run'
  if (type === 'warmup' || type === 'cooldown') return 'warmup'
  if (type === 'walk' || type === 'walk_fast') return 'walk'
  return 'work'
}

function phaseTitle(type: string, labelHe: string): string {
  if (type === 'run') return 'ריצה קלה'
  if (type === 'stride') return 'האצה'
  if (type === 'tempo') return 'קצב בינוני'
  if (type === 'walk' || type === 'walk_fast') return type === 'walk_fast' ? 'הליכה מהירה' : 'הליכה להתאוששות'
  if (type === 'warmup') return 'חימום'
  if (type === 'cooldown') return 'שחרור'
  return labelHe
}

function RunPlayer({ state, workout, onFinish }: { state: AppState; workout: ActiveWorkout; onFinish: () => void }) {
  const segs = useMemo<Seg[]>(
    () => runSegmentsFor(state, workout.kind.startsWith('run') ? workout.kind : 'run_A', workout.min, Boolean(state.enduroYesterday && !workout.min)),
    [state, workout],
  )
  const [started, setStarted] = useState(false)
  const [idx, setIdx] = useState(0)
  const [left, setLeft] = useState(segs[0]?.seconds ?? 0)
  const [running, setRunning] = useState(false)
  const [muted, setMuted] = useState(!state.profile.voice && !state.profile.sound)
  const [queueOpen, setQueueOpen] = useState(false)
  const [skipped, setSkipped] = useState<Record<number, boolean>>({})
  const endAt = useRef(Date.now() + (segs[0]?.seconds ?? 0) * 1000)
  const warned = useRef(false)
  const lock = useRef<WakeLockSentinel | null>(null)
  const seg = segs[idx]
  const next = segs[idx + 1]
  const voiceOn = state.profile.voice && !muted
  const soundOn = state.profile.sound && !muted

  useEffect(() => {
    void unlockAudio()
    void keepAwake().then((l) => {
      lock.current = l
    })
    return () => {
      void lock.current?.release()
    }
  }, [])

  useEffect(() => {
    if (!started || !running || !seg) return
    const id = window.setInterval(() => {
      const remain = (endAt.current - Date.now()) / 1000
      setLeft(remain)
      if (remain <= 10 && remain > 9 && !warned.current) {
        warned.current = true
        speakHe('10 שניות לסיום המקטע', voiceOn)
        if (soundOn) phaseBeep('tick')
      }
      if (remain <= 0) advance(1)
    }, 200)
    return () => window.clearInterval(id)
  }, [started, running, idx, seg])

  function announce(nextSeg: Seg) {
    warned.current = false
    speakHe(phaseSpeech(nextSeg.type), voiceOn)
    if (soundOn) {
      if (nextSeg.type === 'run' || nextSeg.type === 'stride' || nextSeg.type === 'tempo') phaseBeep('run')
      else phaseBeep('walk')
    }
    if (state.profile.vibrate) vibrate(nextSeg.type === 'run' ? [40, 40, 40] : 50)
  }

  function goTo(nextIdx: number, markSkip = false) {
    if (nextIdx >= segs.length) {
      speakHe('כל הכבוד! סיימת את הריצה', voiceOn)
      if (soundOn) phaseBeep('end')
      onFinish()
      return
    }
    if (nextIdx < 0) return
    if (markSkip) setSkipped((s) => ({ ...s, [idx]: true }))
    const target = segs[nextIdx]
    if (!target) return
    setIdx(nextIdx)
    setLeft(target.seconds)
    endAt.current = Date.now() + target.seconds * 1000
    announce(target)
  }

  function advance(dir: number, markSkip = false) {
    goTo(idx + dir, markSkip)
  }

  function toggle() {
    if (!started) {
      setStarted(true)
      setRunning(true)
      endAt.current = Date.now() + (segs[0]?.seconds ?? 0) * 1000
      announce(segs[0]!)
      return
    }
    if (running) {
      setRunning(false)
      setLeft((endAt.current - Date.now()) / 1000)
    } else {
      endAt.current = Date.now() + left * 1000
      setRunning(true)
    }
  }

  function bump(delta: number) {
    setLeft((v) => {
      const nextLeft = Math.max(0, v + delta)
      if (running) endAt.current = Date.now() + nextLeft * 1000
      return nextLeft
    })
  }

  const steps: QueueStep[] = segs.map((s, i) => ({
    id: `run-${i}`,
    titleHe: phaseTitle(s.type, s.labelHe),
    subtitleHe: `${Math.round(s.seconds / 60) || 1} דק׳`,
    part: 'run',
    status: (i === idx ? 'current' : skipped[i] ? 'skipped' : i < idx ? 'completed' : 'upcoming') as StepStatus,
  }))

  if (!seg) return null
  const klass = phaseClass(seg.type)
  const totalRun = segs.filter((s) => s.type === 'run' || s.type === 'stride' || s.type === 'tempo')
  const runIndex = totalRun.findIndex((s) => s === seg)
  const intervalLabel =
    seg.round && seg.rounds
      ? `אינטרוול ${seg.round} מתוך ${seg.rounds}`
      : runIndex >= 0
        ? `אינטרוול ${runIndex + 1} מתוך ${totalRun.length}`
        : `מקטע ${seg.index} מתוך ${seg.total}`

  if (!started) {
    return (
      <div className={`player ${klass}`}>
        <div className="player-top">
          <strong>{workout.titleHe}</strong>
          <button className="icon-btn" onClick={() => setMuted((v) => !v)} aria-label="השתק">{muted ? '🔇' : '🔊'}</button>
        </div>
        <div className="kicker run">לפני הריצה</div>
        <h1 className="phase-hero">{workout.titleHe}</h1>
        <div className="timeline">
          {segs.map((s, i) => (
            <i key={`${s.labelHe}-${i}`} className={phaseClass(s.type)} style={{ flex: Math.max(1, s.seconds) }} />
          ))}
        </div>
        <div className="pace-guide">
          <strong>מבחן הדיבור</strong>
          <p>ריצה קלה: אפשר לדבר במשפטים. אם קשה לדבר — האט. הליכה: התאוששות, לא עצירה.</p>
        </div>
        <p className="muted">משך כולל {Math.round(segs.reduce((s, x) => s + x.seconds, 0) / 60)} דק׳ · {segs.length} מקטעים</p>
        <button className="btn btn-primary" onClick={toggle}>התחל ריצה</button>
        <button className="btn btn-ghost" onClick={() => setQueueOpen(true)}>רשימת התרגילים באימון</button>
        <WorkoutQueue open={queueOpen} steps={steps} onClose={() => setQueueOpen(false)} onJump={(i) => { setIdx(i); setLeft(segs[i]!.seconds) }} />
      </div>
    )
  }

  return (
    <div className={`player ${klass}`}>
      <div className="player-top">
        <strong>{workout.titleHe}</strong>
        <div className="row">
          <button className="icon-btn" onClick={() => setMuted((v) => !v)} aria-label="השתק">{muted ? '🔇' : '🔊'}</button>
          <button className="icon-btn" onClick={() => setQueueOpen(true)} aria-label="רשימת התרגילים באימון">☰</button>
        </div>
      </div>
      <div className={`phase-banner ${klass}`}>{phaseTitle(seg.type, seg.labelHe)}</div>
      <div className="giant-timer num">{formatClock(left)}</div>
      <div className="interval-count">{intervalLabel}</div>
      {next ? (
        <div className="next-bar">
          <span>הבא בתור</span>
          <strong>{phaseTitle(next.type, next.labelHe)}</strong>
          <b className="num">{formatClock(next.seconds)}</b>
        </div>
      ) : (
        <div className="next-bar"><span>הבא בתור</span><strong>סיום הריצה</strong></div>
      )}
      <div className="timeline compact">
        {segs.map((s, i) => (
          <i key={`${s.labelHe}-${i}`} className={`${phaseClass(s.type)} ${i === idx ? 'now' : i < idx ? 'done' : ''}`} style={{ flex: Math.max(1, s.seconds) }} />
        ))}
      </div>
      <div className="timer-controls">
        <button className="btn btn-ghost" onClick={() => bump(-15)}>-15 שנ׳</button>
        <button className="btn btn-ghost" onClick={() => bump(15)}>+15 שנ׳</button>
        <button className="btn btn-ghost" onClick={() => { setLeft(seg.seconds); endAt.current = Date.now() + seg.seconds * 1000 }}>איפוס</button>
      </div>
      <div className="nav-controls">
        <button className="btn btn-ghost" disabled={idx === 0} onClick={() => advance(-1)}>הקודם</button>
        <button className="btn btn-primary" onClick={toggle}>{running ? 'השהה' : 'המשך'}</button>
        <button className="btn btn-ghost" onClick={() => advance(1, true)}>דלג</button>
      </div>
      <MusicBar defaultMode="run" />
      <button className="btn btn-amber" onClick={onFinish}>לסיים ריצה</button>
      <WorkoutQueue open={queueOpen} steps={steps} onClose={() => setQueueOpen(false)} onJump={(i) => goTo(i)} />
    </div>
  )
}

function HomePlayer({
  state,
  workout,
  onFinish,
  onSwapLevel,
}: {
  state: AppState
  workout: ActiveWorkout
  onFinish: () => void
  onSwapLevel: (fromId: string, toId: string) => void
}) {
  const items = homeItemsFor(state, workout.kind, workout.min)
  const [i, setI] = useState(0)
  const [doneSets, setDoneSets] = useState<Record<string, boolean[]>>({})
  const [skipped, setSkipped] = useState<Record<number, boolean>>({})
  const [completed, setCompleted] = useState<Record<number, boolean>>({})
  const [rest, setRest] = useState<number | null>(null)
  const [restRunning, setRestRunning] = useState(true)
  const [hold, setHold] = useState<number | null>(null)
  const [queueOpen, setQueueOpen] = useState(false)
  const item = items[i]
  const ex = item ? getExercise(item.exerciseId) : null
  const sets = doneSets[item?.exerciseId ?? ''] ?? Array.from({ length: item?.sets ?? 1 }, () => false)

  useEffect(() => {
    if ((rest == null || !restRunning) && hold == null) return
    const id = window.setInterval(() => {
      setRest((v) => (v == null || !restRunning ? v : v <= 1 ? null : v - 1))
      setHold((v) => (v == null ? v : v <= 1 ? null : v - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [rest, restRunning, hold])

  const steps: QueueStep[] = items.map((it, idx) => ({
    id: `home-${idx}-${it.exerciseId}`,
    titleHe: getExercise(it.exerciseId).nameHe,
    subtitleHe: `${it.sets} סטים`,
    part: 'home',
    status: (idx === i ? 'current' : skipped[idx] ? 'skipped' : completed[idx] ? 'completed' : 'upcoming') as StepStatus,
  }))

  function jump(next: number, markSkip = false) {
    if (next < 0 || next >= items.length) {
      if (next >= items.length) onFinish()
      return
    }
    if (markSkip) setSkipped((s) => ({ ...s, [i]: true }))
    else setCompleted((s) => ({ ...s, [i]: true }))
    setI(next)
    setRest(null)
    setHold(null)
  }

  if (!item || !ex) {
    return (
      <div className="stack">
        <div className="banner ok">כל התרגילים סומנו.</div>
        <button className="btn btn-primary" onClick={onFinish}>לסיכום</button>
      </div>
    )
  }

  const holdTarget = ex.dose.seconds?.[1] ?? 30
  const musicMode: MusicMode = workout.kind === 'mobility' ? 'chill' : 'strength'

  return (
    <div className="player work">
      <div className="player-top">
        <strong>{workout.titleHe}</strong>
        <button className="icon-btn" onClick={() => setQueueOpen(true)} aria-label="רשימת התרגילים באימון">☰</button>
      </div>
      <div className="muted">תרגיל {i + 1} מתוך {items.length}</div>
      <h1 className="ex-title">{ex.nameHe}</h1>
      <YoutubeDemo exerciseId={ex.id} titleHe={ex.nameHe} />
      <FormGuide exercise={ex} onSwapLevel={onSwapLevel} />
      <div className="set-row">
        {sets.map((on, si) => (
          <button
            key={si}
            className={on ? 'on' : ''}
            onClick={() => {
              const next = [...sets]
              next[si] = !next[si]
              setDoneSets({ ...doneSets, [ex.id]: next })
              if (!on) {
                setRest(75)
                setRestRunning(true)
              }
            }}
          >
            סט {si + 1}
          </button>
        ))}
      </div>
      {ex.dose.seconds ? (
        <button className="btn btn-ghost" onClick={() => setHold(holdTarget)}>טיימר החזקה {holdTarget} שנ׳</button>
      ) : null}
      {rest != null ? (
        <div className="card rest-card">
          <div className="muted">מנוחה</div>
          <div className="giant-timer num">{formatClock(rest)}</div>
          <div className="timer-controls">
            <button className="btn btn-ghost" onClick={() => setRest((v) => Math.max(0, (v ?? 0) - 15))}>-15 שנ׳</button>
            <button className="btn btn-ghost" onClick={() => setRestRunning((v) => !v)}>{restRunning ? 'השהה' : 'המשך'}</button>
            <button className="btn btn-ghost" onClick={() => setRest((v) => (v ?? 0) + 15)}>+15 שנ׳</button>
            <button className="btn btn-ghost" onClick={() => setRest(75)}>איפוס</button>
            <button className="btn btn-ghost" onClick={() => setRest(null)}>דלג מנוחה</button>
          </div>
        </div>
      ) : null}
      {hold != null ? (
        <div className="card rest-card">
          <div className="muted">החזקה</div>
          <div className="giant-timer num">{formatClock(hold)}</div>
        </div>
      ) : null}
      <MusicBar defaultMode={musicMode} />
      <div className="nav-controls">
        <button className="btn btn-ghost" disabled={i === 0} onClick={() => jump(i - 1)}>הקודם</button>
        <button className="btn btn-ghost" onClick={() => jump(i + 1, true)}>דלג</button>
        <button className="btn btn-primary" onClick={() => (i === items.length - 1 ? onFinish() : jump(i + 1))}>
          {i === items.length - 1 ? 'סיום' : 'הבא'}
        </button>
      </div>
      <WorkoutQueue open={queueOpen} steps={steps} onClose={() => setQueueOpen(false)} onJump={(idx) => jump(idx)} />
    </div>
  )
}
