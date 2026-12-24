import { DEFAULT_PROGRESS, getExercise } from '../data/exercises'
import { flattenRun, getWeek, mainRunSeconds } from '../data/plan'
import { MIN10, ROUTINES } from '../data/routines'
import { KIND_HE, SCHEDULES } from '../data/schedules'
import type { AppState, DayPlan, HomeItem, SessionKind, SessionLog, Track, WorkoutMode } from '../types'
import { addDays, clamp, daysBetween, startOfWeekSunday, todayIso } from './dates'

export function currentWeekNumber(state: AppState, today = todayIso()): number {
  if (state.profile.weekOverride) return clamp(state.profile.weekOverride, 1, 24)
  const start = state.profile.startDate
  const diff = daysBetween(start, today)
  if (diff < 0) return 1
  return clamp(Math.floor(diff / 7) + 1, 1, 24)
}

export function weekDates(state: AppState, week: number): string[] {
  const week1Sunday = startOfWeekSunday(state.profile.startDate)
  const sunday = addDays(week1Sunday, (week - 1) * 7)
  return Array.from({ length: 7 }, (_, i) => addDays(sunday, i))
}

function resolveKind(track: Track, week: number, kind: SessionKind): SessionKind {
  if (track === 3 && (kind === 'strength_A' || kind === 'strength_B')) {
    return week % 2 === 1 ? 'strength_A' : 'strength_B'
  }
  return kind
}

export function titleFor(kind: SessionKind, week: number, track: Track): { titleHe: string; subtitleHe: string; durationMin: number } {
  const plan = getWeek(week)
  if (kind === 'run_A') {
    const extra = track === 3 && week >= 13 ? ' · אפשר האצות בסוף' : ''
    return { titleHe: 'ריצה A + שריון רץ', subtitleHe: plan.runs.run_A.summaryHe + extra, durationMin: Math.round(mainRunSeconds(plan.runs.run_A) / 60) + 16 }
  }
  if (kind === 'run_B') return { titleHe: 'ריצה B + ניידות', subtitleHe: plan.runs.run_B.summaryHe, durationMin: Math.round(mainRunSeconds(plan.runs.run_B) / 60) + 14 }
  if (kind === 'run_L') {
    return {
      titleHe: week === 24 ? 'ריצת יעד 10 ק״מ' : 'ריצה ארוכה + שחרור וניידות',
      subtitleHe: plan.runs.run_L.summaryHe,
      durationMin: Math.round(mainRunSeconds(plan.runs.run_L) / 60) + 16,
    }
  }
  if (kind === 'strength_A') return { titleHe: 'כוח A + גמישות ושיווי משקל', subtitleHe: 'דחיפה, סקוואט, שוקיים, ליבה', durationMin: 40 }
  if (kind === 'strength_B') return { titleHe: 'כוח B + גמישות ושיווי משקל', subtitleHe: 'משיכה, ישבן, רגל אחת, אחיזה', durationMin: 40 }
  if (kind === 'strength_C') return { titleHe: 'כוח C קצר', subtitleHe: 'ליבה, שוקיים, ישבן אמצעי, אחיזה', durationMin: 22 }
  if (kind === 'mobility') return { titleHe: 'ניידות 10 דקות', subtitleHe: 'אופציונלי · לא חובה לרצף', durationMin: 10 }
  if (kind === 'min10') return { titleHe: 'מצב יום עמוס · 10 דקות', subtitleHe: 'נספר ליעד השבועי', durationMin: 10 }
  if (kind === 'rest') return { titleHe: 'מנוחה', subtitleHe: 'אפשר 10 דק׳ ניידות אם בא לך', durationMin: 0 }
  return { titleHe: KIND_HE[kind], subtitleHe: '', durationMin: 20 }
}

export function buildWeek(state: AppState, week: number, today = todayIso()): DayPlan[] {
  const dates = weekDates(state, week)
  const slots = SCHEDULES[state.profile.track]
  return slots.map((slot, i) => {
    const kind = resolveKind(state.profile.track, week, slot.kind)
    const meta = titleFor(kind, week, state.profile.track)
    const date = dates[i] ?? today
    let softened = false
    let titleHe = meta.titleHe
    let subtitleHe = meta.subtitleHe
    if (state.enduroYesterday && date === today && (kind === 'run_A' || kind === 'run_B' || kind === 'run_L')) {
      softened = true
      titleHe = 'הליכה-ריצה קלה אחרי אנדורו'
      subtitleHe = 'ריככנו את הריצה: יותר הליכה, פחות עומס. אפשר גם ניידות.'
    }
    return {
      weekday: slot.weekday,
      date,
      kind,
      titleHe,
      subtitleHe,
      durationMin: meta.durationMin,
      optional: slot.optional,
      countsTowardGoal: slot.countsTowardGoal,
      addons: slot.addons,
      softened,
    }
  })
}

export function todayPlan(state: AppState, today = todayIso()): DayPlan {
  const week = currentWeekNumber(state, today)
  const days = buildWeek(state, week, today)
  if (today < state.profile.startDate) {
    return days.find((d) => d.countsTowardGoal) ?? days[0]!
  }
  const found = days.find((d) => d.date === today)
  if (found) return found
  const weekday = new Date(`${today}T12:00:00`).getDay()
  const slot = SCHEDULES[state.profile.track][weekday]
  const kind = resolveKind(state.profile.track, week, slot?.kind ?? 'rest')
  const meta = titleFor(kind, week, state.profile.track)
  return {
    weekday,
    date: today,
    kind,
    titleHe: meta.titleHe,
    subtitleHe: meta.subtitleHe,
    durationMin: meta.durationMin,
    optional: slot?.optional ?? true,
    countsTowardGoal: slot?.countsTowardGoal ?? false,
    addons: slot?.addons ?? [],
  }
}

export function logForDate(state: AppState, date: string): SessionLog | undefined {
  return [...state.logs].reverse().find((l) => l.date === date && (l.status === 'done' || l.status === 'min'))
}

export function partsForDate(state: AppState, date: string): { run: boolean; home: boolean } {
  const logs = state.logs.filter((l) => l.date === date && (l.status === 'done' || l.status === 'min'))
  return {
    run: logs.some((l) => Boolean(l.runDone) || l.mode === 'run' || l.mode === 'both' || (l.kind.startsWith('run') && l.mode !== 'home')),
    home: logs.some((l) => Boolean(l.homeDone) || l.mode === 'home' || l.mode === 'both' || (!l.kind.startsWith('run') && l.mode !== 'run')),
  }
}

export function defaultModeFor(kind: SessionKind): WorkoutMode {
  if (kind.startsWith('run')) return 'both'
  return 'home'
}

export function homeItemsFor(state: AppState, kind: SessionKind, min: boolean): HomeItem[] {
  if (min) return MIN10.strengthIds.map((exerciseId) => ({ exerciseId, sets: 1 }))
  if (kind.startsWith('run')) {
    if (kind === 'run_B') return ROUTINES.routine_mobility_10.exerciseIds.map((exerciseId) => ({ exerciseId, sets: 1 }))
    if (kind === 'run_L') {
      return [
        ...armorItems(state),
        ...ROUTINES.routine_mobility_10.exerciseIds.slice(0, 4).map((exerciseId) => ({ exerciseId, sets: 1 })),
      ]
    }
    return armorItems(state)
  }
  if (kind === 'rest' || kind === 'mobility') {
    return ROUTINES.routine_mobility_10.exerciseIds.map((exerciseId) => ({ exerciseId, sets: 1 }))
  }
  return strengthItems(kind, state)
}

export function durationForMode(state: AppState, kind: SessionKind, mode: WorkoutMode, min: boolean): number {
  if (min) return 10
  const runMin = kind.startsWith('run')
    ? Math.max(12, Math.round(runSegmentsFor(state, kind, false, Boolean(state.enduroYesterday)).reduce((s, x) => s + x.seconds, 0) / 60))
    : 12
  const homeMin = Math.max(8, homeItemsFor(state, kind, false).length * 3)
  if (mode === 'run') return runMin
  if (mode === 'home') return homeMin
  return runMin + homeMin
}

export function weekLogs(state: AppState, week: number): SessionLog[] {
  return state.logs.filter((l) => l.week === week && (l.status === 'done' || l.status === 'min'))
}

export function weeklyCompleted(state: AppState, week: number): number {
  const days = buildWeek(state, week)
  const requiredDates = new Set(days.filter((d) => d.countsTowardGoal).map((d) => d.date))
  const done = new Set(
    state.logs.filter((l) => l.week === week && (l.status === 'done' || l.status === 'min') && (requiredDates.has(l.date) || l.kind === 'min10')).map((l) => l.date),
  )
  return done.size
}

export function weeklyGoal(state: AppState): number {
  return state.profile.track
}

export function streakWeeks(state: AppState, today = todayIso()): number {
  const current = currentWeekNumber(state, today)
  let streak = 0
  for (let w = current; w >= 1; w -= 1) {
    const goal = weeklyGoal(state)
    const done = weeklyCompleted(state, w)
    const grace = state.graceUsedWeek === w || done >= goal - 1 && state.logs.some((l) => l.week === w && l.status === 'min')
    if (done >= goal || (grace && done >= goal - 1)) streak += 1
    else if (w === current) continue
    else break
  }
  return streak
}

export function longestRunLast30(state: AppState, today = todayIso()): { seconds: number; km: number } {
  const from = addDays(today, -30)
  let seconds = 0
  let km = 0
  for (const log of state.logs) {
    if (log.date < from || log.date > today) continue
    if (!['run_A', 'run_B', 'run_L', 'goal_10k', 'min10'].includes(log.kind)) continue
    seconds = Math.max(seconds, log.longestRunSec ?? log.durationSec)
    km = Math.max(km, log.post?.distanceKm ?? 0)
  }
  return { seconds, km }
}

export function spikeWarning(state: AppState, plannedSec: number, today = todayIso()): string | null {
  const longest = longestRunLast30(state, today)
  if (longest.seconds < 20 * 60) return null
  if (plannedSec > longest.seconds * 1.1) {
    return 'הריצה הזו ארוכה משמעותית מהריצה הארוכה שלך ב-30 הימים האחרונים. להוסיף הליכה של 2 דק׳ באמצע?'
  }
  return null
}

export function lastWorkoutDate(state: AppState): string | null {
  const done = state.logs.filter((l) => l.status === 'done' || l.status === 'min').map((l) => l.date).sort()
  return done.at(-1) ?? null
}

export function daysSinceLast(state: AppState, today = todayIso()): number | null {
  const last = lastWorkoutDate(state)
  if (!last) return null
  return daysBetween(last, today)
}

export function strengthItems(kind: SessionKind, state: AppState): { exerciseId: string; sets: number }[] {
  const week = currentWeekNumber(state)
  const plan = getWeek(week)
  let sets = plan.strengthSets
  if (plan.kind === 'deload') sets = Math.max(1, sets - 1)
  const id = (key: keyof typeof DEFAULT_PROGRESS) => {
    const fallback = DEFAULT_PROGRESS[key] ?? 'push_wall'
    if (key === 'calf') return state.progress.find((p) => p.currentExerciseId.startsWith('calf_'))?.currentExerciseId ?? fallback
    if (key === 'tib') return state.progress.find((p) => p.currentExerciseId.startsWith('tib_'))?.currentExerciseId ?? fallback
    if (key === 'glute_med') return state.progress.find((p) => p.currentExerciseId === 'clamshell' || p.currentExerciseId.startsWith('abduct') || p.currentExerciseId === 'lateral_step')?.currentExerciseId ?? fallback
    const pattern = key === 'shoulder' ? 'shoulder' : key
    return state.progress.find((p) => p.pattern === pattern)?.currentExerciseId ?? fallback
  }
  if (kind === 'strength_A') {
    return [
      { exerciseId: id('push'), sets },
      { exerciseId: id('squat'), sets },
      { exerciseId: id('pull'), sets: Math.max(1, sets - 1) },
      { exerciseId: id('calf'), sets },
      { exerciseId: id('tib'), sets },
      { exerciseId: id('core'), sets },
      { exerciseId: id('balance'), sets: 2 },
    ]
  }
  if (kind === 'strength_B') {
    return [
      { exerciseId: id('pull'), sets },
      { exerciseId: id('hinge'), sets },
      { exerciseId: id('squat'), sets },
      { exerciseId: week >= 7 ? id('shoulder') : id('push'), sets: Math.max(1, sets - 1) },
      { exerciseId: id('glute_med'), sets },
      { exerciseId: week >= 11 ? 'calf_eccentric_step' : id('calf'), sets },
      { exerciseId: 'core_side_plank_knee', sets },
      { exerciseId: 'core_dead_bug', sets },
      { exerciseId: 'grip_towel_squeeze', sets: 3 },
      { exerciseId: id('balance'), sets: 2 },
    ]
  }
  if (kind === 'strength_C') {
    return [
      { exerciseId: id('core'), sets: 2 },
      { exerciseId: id('calf'), sets: 2 },
      { exerciseId: id('glute_med'), sets: 2 },
      { exerciseId: 'grip_towel_squeeze', sets: 2 },
      { exerciseId: 'mob_cat_cow', sets: 1 },
    ]
  }
  if (kind === 'min10') return MIN10.strengthIds.map((exerciseId) => ({ exerciseId, sets: 1 }))
  return ROUTINES.routine_mobility_10.exerciseIds.map((exerciseId) => ({ exerciseId, sets: 1 }))
}

export function armorItems(state: AppState): { exerciseId: string; sets: number }[] {
  const calf = state.progress.find((p) => p.currentExerciseId.startsWith('calf_'))?.currentExerciseId ?? 'calf_double'
  return [
    { exerciseId: calf, sets: 2 },
    { exerciseId: 'tib_raise_wall', sets: 2 },
    { exerciseId: 'clamshell', sets: 2 },
  ]
}

export function runSegmentsFor(state: AppState, kind: SessionKind, min: boolean, softened: boolean) {
  if (min) {
    return MIN10.run.blocks.map((b, i, arr) => ({ ...b, index: i + 1, total: arr.length }))
  }
  const week = currentWeekNumber(state)
  const plan = getWeek(week)
  const session = kind === 'run_B' ? plan.runs.run_B : kind === 'run_L' ? plan.runs.run_L : plan.runs.run_A
  let segs = flattenRun(session, true)
  if (softened) {
    segs = segs.map((s) => (s.type === 'run' || s.type === 'stride' || s.type === 'tempo' ? { ...s, type: 'walk' as const, labelHe: 'הליכה קלה' } : s))
  }
  return segs.map((s, i, arr) => ({ ...s, index: i + 1, total: arr.length }))
}

export function easierHarder(exerciseId: string): { easier?: string; harder?: string } {
  const ex = getExercise(exerciseId)
  return { easier: ex.easierId, harder: ex.harderId }
}

export function adherencePct(state: AppState, today = todayIso()): number {
  const week = currentWeekNumber(state, today)
  let planned = 0
  let done = 0
  for (let w = 1; w <= week; w += 1) {
    planned += weeklyGoal(state)
    done += Math.min(weeklyGoal(state), weeklyCompleted(state, w))
  }
  if (!planned) return 0
  return Math.round((done / planned) * 100)
}
