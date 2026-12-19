import { useEffect, useMemo, useRef, useState } from 'react'
import { ExerciseAnim } from '../components/ExerciseAnim'
import { MusicBar } from '../components/MusicBar'
import { getExercise, youtubeUrl } from '../data/exercises'
import { keepAwake, phaseBeep, unlockAudio, vibrate } from '../lib/audio'
import { formatClock } from '../lib/dates'
import { armorItems, runSegmentsFor, strengthItems } from '../lib/engine'
import { phaseSpeech, speakHe } from '../lib/speech'
import type { ActiveWorkout, AnimKind, AppState, MusicMode } from '../types'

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
  onFinish: () => void
  onSwapLevel: (fromId: string, toId: string) => void
}

export function WorkoutScreen({ state, workout, onFinish, onSwapLevel }: Props) {
  const isRun = workout.kind.startsWith('run')
  if (isRun) {
    return <RunPlayer state={state} workout={workout} onFinish={onFinish} />
  }
  return <StrengthPlayer state={state} workout={workout} onFinish={onFinish} onSwapLevel={onSwapLevel} />
}

function phaseClass(type: string): string {
  if (type === 'run' || type === 'stride' || type === 'tempo') return 'run'
  if (type === 'warmup' || type === 'cooldown') return 'warmup'
  if (type === 'walk' || type === 'walk_fast') return 'walk'
  return 'work'
}

function phaseAnim(type: string): AnimKind {
  if (type === 'run' || type === 'stride' || type === 'tempo') return 'run'
  if (type === 'walk' || type === 'walk_fast' || type === 'warmup' || type === 'cooldown') return 'walk'
  return 'core'
}

function RunPlayer({ state, workout, onFinish }: { state: AppState; workout: ActiveWorkout; onFinish: () => void }) {
  const segs = useMemo<Seg[]>(
    () => runSegmentsFor(state, workout.kind, workout.min, Boolean(state.enduroYesterday && !workout.min)),
    [state, workout],
  )
  const [idx, setIdx] = useState(0)
  const [left, setLeft] = useState(segs[0]?.seconds ?? 0)
  const [running, setRunning] = useState(true)
  const [showMusic, setShowMusic] = useState(false)
  const endAt = useRef(Date.now() + (segs[0]?.seconds ?? 0) * 1000)
  const warned = useRef(false)
  const lock = useRef<WakeLockSentinel | null>(null)
  const seg = segs[idx]

  useEffect(() => {
    void unlockAudio()
    void keepAwake().then((l) => {
      lock.current = l
    })
    speakHe(phaseSpeech(segs[0]?.type ?? 'warmup'), state.profile.voice)
    return () => {
      void lock.current?.release()
    }
  }, [])

  useEffect(() => {
    if (!running || !seg) return
    const id = window.setInterval(() => {
      const remain = (endAt.current - Date.now()) / 1000
      setLeft(remain)
      if (remain <= 10 && remain > 9 && !warned.current) {
        warned.current = true
        speakHe('10 שניות לסיום', state.profile.voice)
        if (state.profile.sound) phaseBeep('tick')
      }
      if (remain <= 0) advance(1)
    }, 200)
    return () => window.clearInterval(id)
  }, [running, idx, seg])

  function announce(next: Seg) {
    warned.current = false
    speakHe(phaseSpeech(next.type), state.profile.voice)
    if (state.profile.sound) {
      if (next.type === 'run' || next.type === 'stride' || next.type === 'tempo') phaseBeep('run')
      else phaseBeep('walk')
    }
    if (state.profile.vibrate) vibrate(next.type === 'run' ? [40, 40, 40] : 50)
  }

  function advance(dir: number) {
    const nextIdx = idx + dir
    if (nextIdx >= segs.length) {
      speakHe('כל הכבוד! סיימת את האימון', state.profile.voice)
      if (state.profile.sound) phaseBeep('end')
      onFinish()
      return
    }
    if (nextIdx < 0) return
    const next = segs[nextIdx]
    if (!next) return
    setIdx(nextIdx)
    setLeft(next.seconds)
    endAt.current = Date.now() + next.seconds * 1000
    announce(next)
  }

  function toggle() {
    if (running) {
      setRunning(false)
      setLeft((endAt.current - Date.now()) / 1000)
    } else {
      endAt.current = Date.now() + left * 1000
      setRunning(true)
    }
  }

  if (!seg) return null
  const size = 240
  const stroke = 14
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.max(0, Math.min(1, left / seg.seconds))
  const klass = phaseClass(seg.type)
  const musicMode: MusicMode = klass === 'run' ? 'run' : klass === 'warmup' ? 'chill' : 'run'

  return (
    <div className={`player ${klass}`}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>{workout.titleHe}</strong>
        <button className="icon-btn" onClick={() => setShowMusic((v) => !v)}>♪</button>
      </div>
      <div className={`phase-badge pill-${klass === 'run' ? 'run' : klass === 'walk' ? 'walk' : 'warm'}`}>{seg.labelHe}</div>
      <div className="timer-wrap">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={stroke} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={klass === 'run' ? '#22c55e' : klass === 'walk' ? '#38bdf8' : '#f59e0b'}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${c} ${c}`}
            strokeDashoffset={c * (1 - pct)}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>
        <div className="timer-digits">{formatClock(left)}</div>
      </div>
      <ExerciseAnim kind={phaseAnim(seg.type)} large />
      <div className="muted" style={{ textAlign: 'center' }}>
        מקטע {seg.index}/{seg.total}
        {seg.round ? ` · חזרה ${seg.round}/${seg.rounds}` : ''}
      </div>
      <div className="dots">
        {segs.slice(0, 18).map((s, i) => (
          <i key={`${s.labelHe}-${i}`} className={i < idx ? 'on' : i === idx ? 'now' : ''} />
        ))}
      </div>
      <div className="controls">
        <button className="btn btn-ghost" dir="ltr" onClick={() => { endAt.current += 15000; setLeft((v) => v + 15) }}>+15s</button>
        <button className="btn btn-primary" onClick={toggle}>{running ? 'השהה' : 'המשך'}</button>
        <button className="btn btn-ghost" onClick={() => advance(1)}>דלג</button>
      </div>
      {showMusic ? <MusicBar defaultMode={musicMode} /> : null}
      <button className="btn btn-amber" onClick={onFinish}>לסיים ולסכם</button>
    </div>
  )
}

function StrengthPlayer({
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
  const items = workout.kind.startsWith('run') ? armorItems(state) : strengthItems(workout.min ? 'min10' : workout.kind === 'mobility' ? 'mobility' : workout.kind, state)
  const [i, setI] = useState(0)
  const [doneSets, setDoneSets] = useState<Record<string, boolean[]>>({})
  const [rest, setRest] = useState<number | null>(null)
  const [hold, setHold] = useState<number | null>(null)
  const [showMusic, setShowMusic] = useState(false)
  const item = items[i]
  const ex = item ? getExercise(item.exerciseId) : null
  const sets = doneSets[item?.exerciseId ?? ''] ?? Array.from({ length: item?.sets ?? 1 }, () => false)

  useEffect(() => {
    if (rest == null && hold == null) return
    const id = window.setInterval(() => {
      setRest((v) => (v == null ? v : v <= 1 ? null : v - 1))
      setHold((v) => (v == null ? v : v <= 1 ? null : v - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [rest, hold])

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
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>{workout.titleHe}</strong>
        <button className="icon-btn" onClick={() => setShowMusic((v) => !v)}>♪</button>
      </div>
      <div className="muted">תרגיל {i + 1}/{items.length}</div>
      <ExerciseAnim kind={ex.anim} large />
      <h2 style={{ margin: 0 }}>{ex.nameHe}</h2>
      <details className="cue">
        <summary>הנחיות</summary>
        <ul>{ex.cuesHe.map((c) => <li key={c}>{c}</li>)}</ul>
      </details>
      <div className="wrap">
        {ex.easierId ? <button className="chip" onClick={() => onSwapLevel(ex.id, ex.easierId!)}>קל יותר</button> : null}
        {ex.harderId ? <button className="chip" onClick={() => onSwapLevel(ex.id, ex.harderId!)}>קשה יותר</button> : null}
        {ex.ladder?.map((id) => (
          <button key={id} className={`chip ${id === ex.id ? 'on' : ''}`} onClick={() => onSwapLevel(ex.id, id)}>
            {getExercise(id).level ?? '•'}
          </button>
        ))}
      </div>
      <a className="btn btn-sky" href={youtubeUrl(ex.youtubeQuery)} target="_blank" rel="noreferrer">צפה בסרטון הדגמה</a>
      <div className="set-row">
        {sets.map((on, si) => (
          <button
            key={si}
            className={on ? 'on' : ''}
            onClick={() => {
              const next = [...sets]
              next[si] = !next[si]
              setDoneSets({ ...doneSets, [ex.id]: next })
              if (!on) setRest(75)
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
        <div className="card" style={{ textAlign: 'center' }}>
          <div className="muted">מנוחה</div>
          <div className="timer-digits" style={{ position: 'static' }}>{formatClock(rest)}</div>
          <div className="row">
            <button className="btn btn-ghost" dir="ltr" onClick={() => setRest((v) => (v ?? 0) + 15)}>+15s</button>
            <button className="btn btn-ghost" dir="ltr" onClick={() => setRest((v) => Math.max(0, (v ?? 0) - 15))}>-15s</button>
          </div>
        </div>
      ) : null}
      {hold != null ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <div className="muted">החזקה</div>
          <div className="timer-digits" style={{ position: 'static' }}>{formatClock(hold)}</div>
        </div>
      ) : null}
      {showMusic ? <MusicBar defaultMode={musicMode} /> : null}
      <div className="controls">
        <button className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>הקודם</button>
        <button className="btn btn-primary" onClick={() => (i === items.length - 1 ? onFinish() : setI(i + 1))}>
          {i === items.length - 1 ? 'סיום' : 'הבא'}
        </button>
        <button className="btn btn-ghost" onClick={onFinish}>דלג לסיכום</button>
      </div>
    </div>
  )
}
