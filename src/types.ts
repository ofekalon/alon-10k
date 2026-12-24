export type Phase = 1 | 2 | 3 | 4
export type Level = 'B' | 'B1' | 'B2' | 'B3' | 'B4' | 'I' | 'I1' | 'I2' | 'I3' | 'A' | 'A1' | 'A2' | 'A3' | 'A4' | 'alt'
export type Pattern =
  | 'push'
  | 'shoulder'
  | 'pull'
  | 'grip'
  | 'squat'
  | 'hinge'
  | 'runner_armor'
  | 'core'
  | 'balance'
  | 'mobility'
export type Traffic = 'green' | 'yellow' | 'red'
export type Track = 3 | 4 | 5
export type SessionKind =
  | 'run_A'
  | 'run_B'
  | 'run_L'
  | 'strength_A'
  | 'strength_B'
  | 'strength_C'
  | 'mobility'
  | 'min10'
  | 'rest'
  | 'test'
  | 'goal_10k'
export type AnimKind =
  | 'push'
  | 'pull'
  | 'squat'
  | 'hinge'
  | 'calf'
  | 'core'
  | 'balance'
  | 'mobility'
  | 'run'
  | 'walk'
  | 'lunge'
export type MusicMode = 'run' | 'strength' | 'chill'
export type SleepQuality = 'good' | 'ok' | 'poor'
export type WorkoutMode = 'run' | 'home' | 'both'
export type WorkoutPart = 'run' | 'home'
export type StepStatus = 'completed' | 'current' | 'skipped' | 'upcoming'
export type ScreenId =
  | 'today'
  | 'plan'
  | 'week'
  | 'library'
  | 'exercise'
  | 'progress'
  | 'settings'
  | 'safety'
  | 'checkin_pre'
  | 'workout'
  | 'checkin_post'
  | 'tests'
  | 'comeback'

export interface Exercise {
  id: string
  pattern: Pattern
  level?: Level
  nameHe: string
  cuesHe: string[]
  mistakesHe?: string[]
  dose: { sets: number; reps?: [number, number]; seconds?: [number, number]; perSide?: boolean }
  easierId?: string
  harderId?: string
  equipmentHe?: string
  safetyHe?: string
  anim: AnimKind
  youtubeQuery: string
  ladder?: string[]
}

export interface FormGuide {
  musclesHe: string[]
  startHe: string
  performHe: string
  focusHe: string
  breathHe: string
}

export interface RunSegment {
  type: 'walk' | 'run' | 'stride' | 'walk_fast' | 'warmup' | 'cooldown' | 'tempo'
  seconds: number
  label?: string
}

export interface RunBlock {
  segments: RunSegment[]
  repeat?: number
}

export interface RunSession {
  id: 'run_A' | 'run_B' | 'run_L'
  blocks: RunBlock[]
  warmup: string
  cooldown: string
  addons?: string[]
  targetRpe: [number, number]
  notesHe?: string
  isDistanceGoal?: boolean
  summaryHe: string
}

export interface StrengthItem {
  pattern: Pattern
  exerciseId?: string
  volumeAdjust?: number
}

export interface WeekPlan {
  week: number
  phase: Phase
  kind: 'normal' | 'deload' | 'test' | 'taper' | 'goal'
  runs: { run_A: RunSession; run_B: RunSession; run_L: RunSession }
  strengthLevelHint: string
  strengthSets: number
  mobilityHe: string
  balanceLevelHint: string
  milestoneHe?: string
  weeklyRunHe: string
}

export interface UserProfile {
  name: string
  age: number
  heightCm: number
  weightKg: number
  activityHe: string
  injuriesHe: string
  hobbyHe: string
  track: Track
  trainingDays: number[]
  anchorHe: string
  obstaclePlanHe: string
  startDate: string
  goalDate: string
  sound: boolean
  voice: boolean
  vibrate: boolean
  music: boolean
  dark: boolean
  weekOverride: number | null
}

export interface PatternProgress {
  pattern: Pattern
  currentExerciseId: string
  consecutiveTopCompletions: number
}

export interface CheckInPre {
  energy: 1 | 2 | 3 | 4 | 5
  sleep: SleepQuality
  joints: Record<string, Traffic>
}

export interface CheckInPost {
  rpe: number
  joints: Record<string, Traffic>
  completed: 'full' | 'partial' | 'min'
  note?: string
  distanceKm?: number
}

export interface SessionLog {
  id: string
  date: string
  week: number
  kind: SessionKind
  plannedId?: string
  status: 'done' | 'min' | 'skipped' | 'moved'
  durationSec: number
  pre?: CheckInPre
  post?: CheckInPost
  intervalsCompleted?: number
  longestRunSec?: number
  mode?: WorkoutMode
  runDone?: boolean
  homeDone?: boolean
}

export interface TestResult {
  date: string
  week: number
  testId: string
  value: number
  unit: string
  side?: 'left' | 'right'
}

export interface DayPlan {
  weekday: number
  date: string
  kind: SessionKind
  titleHe: string
  subtitleHe: string
  durationMin: number
  optional: boolean
  countsTowardGoal: boolean
  addons: string[]
  softened?: boolean
}

export interface AppState {
  profile: UserProfile
  logs: SessionLog[]
  progress: PatternProgress[]
  tests: TestResult[]
  graceUsedWeek: number | null
  enduroYesterday: boolean
  lastComebackCheck: string | null
  celebrated: string[]
  lastMode: WorkoutMode
}

export interface TimerSegment {
  type: RunSegment['type']
  seconds: number
  labelHe: string
  index: number
  total: number
  round?: number
  rounds?: number
}

export interface ActiveWorkout {
  kind: SessionKind
  titleHe: string
  week: number
  min: boolean
  mode: WorkoutMode
  startedAt: number
  pre?: CheckInPre
}

export interface HomeItem {
  exerciseId: string
  sets: number
}

export interface QueueStep {
  id: string
  titleHe: string
  subtitleHe?: string
  part: WorkoutPart
  status: StepStatus
}
