import { DEFAULT_PROGRESS } from '../data/exercises'
import type { AppState, Pattern, PatternProgress, UserProfile } from '../types'

const KEY = 'alon-10k-v1'

export const DEFAULT_PROFILE: UserProfile = {
  name: 'אלון',
  age: 57,
  heightCm: 170,
  weightKg: 70,
  activityHe: 'פעיל קלות',
  injuriesHe: 'אין פציעות פעילות',
  hobbyHe: 'רכיבת אנדורו',
  track: 3,
  trainingDays: [0, 2, 6],
  anchorHe: 'אחרי הקפה של הבוקר',
  obstaclePlanHe: 'אם ירד גשם — כוח וניידות בבית',
  startDate: '2026-12-20',
  goalDate: '2027-06-05',
  sound: true,
  voice: true,
  vibrate: true,
  music: true,
  dark: true,
  weekOverride: null,
}

function defaultProgress(): PatternProgress[] {
  return (Object.keys(DEFAULT_PROGRESS) as Array<keyof typeof DEFAULT_PROGRESS>).map((key) => ({
    pattern: (key === 'calf' || key === 'tib' || key === 'glute_med' ? 'runner_armor' : key) as Pattern,
    currentExerciseId: DEFAULT_PROGRESS[key] ?? 'push_wall',
    consecutiveTopCompletions: 0,
  }))
}

export function defaultState(): AppState {
  return {
    profile: { ...DEFAULT_PROFILE },
    logs: [],
    progress: defaultProgress(),
    tests: [],
    graceUsedWeek: null,
    enduroYesterday: false,
    lastComebackCheck: null,
    celebrated: [],
    lastMode: 'both',
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultState()
    const parsed = JSON.parse(raw) as Partial<AppState>
    const base = defaultState()
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...parsed.profile },
      logs: parsed.logs ?? [],
      progress: parsed.progress?.length ? parsed.progress : base.progress,
      tests: parsed.tests ?? [],
      celebrated: parsed.celebrated ?? [],
      lastMode: parsed.lastMode ?? 'both',
    }
  } catch {
    return defaultState()
  }
}

export function saveState(state: AppState): void {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function exportState(state: AppState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `alon-10k-backup-${state.profile.startDate}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export async function importState(file: File): Promise<AppState> {
  const text = await file.text()
  const parsed = JSON.parse(text) as AppState
  if (!parsed.profile || !Array.isArray(parsed.logs)) {
    throw new Error('קובץ גיבוי לא תקין')
  }
  saveState(parsed)
  return parsed
}

export function progressFor(state: AppState, exerciseId: string, fallbackPattern: Pattern): PatternProgress {
  const found = state.progress.find((p) => p.currentExerciseId === exerciseId || p.pattern === fallbackPattern)
  return found ?? { pattern: fallbackPattern, currentExerciseId: exerciseId, consecutiveTopCompletions: 0 }
}

export function currentIdFor(state: AppState, ladderKey: string, fallback: string): string {
  const hit = state.progress.find((p) => p.currentExerciseId.startsWith(ladderKey) || p.pattern === ladderKey)
  if (ladderKey === 'calf') return state.progress.find((p) => p.currentExerciseId.startsWith('calf_'))?.currentExerciseId ?? fallback
  if (ladderKey === 'tib') return state.progress.find((p) => p.currentExerciseId.startsWith('tib_'))?.currentExerciseId ?? fallback
  if (ladderKey === 'glute_med') {
    return state.progress.find((p) => ['abduct_side_lying', 'clamshell', 'abduct_standing', 'lateral_step', 'single_leg_hop_small'].includes(p.currentExerciseId))?.currentExerciseId ?? fallback
  }
  return hit?.currentExerciseId ?? fallback
}
