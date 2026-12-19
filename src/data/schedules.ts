import type { SessionKind, Track } from '../types'

export interface ScheduleSlot {
  weekday: number
  kind: SessionKind
  optional: boolean
  countsTowardGoal: boolean
  addons: string[]
}

export const TRACK_HE: Record<Track, string> = {
  3: '3 ימים',
  4: '4 ימים',
  5: '5 ימים',
}

export const SCHEDULES: Record<Track, ScheduleSlot[]> = {
  3: [
    { weekday: 0, kind: 'run_A', optional: false, countsTowardGoal: true, addons: ['runner_armor'] },
    { weekday: 1, kind: 'mobility', optional: true, countsTowardGoal: false, addons: [] },
    { weekday: 2, kind: 'strength_A', optional: false, countsTowardGoal: true, addons: ['mobility', 'balance'] },
    { weekday: 3, kind: 'rest', optional: false, countsTowardGoal: false, addons: [] },
    { weekday: 4, kind: 'mobility', optional: true, countsTowardGoal: false, addons: [] },
    { weekday: 5, kind: 'rest', optional: false, countsTowardGoal: false, addons: [] },
    { weekday: 6, kind: 'run_L', optional: false, countsTowardGoal: true, addons: ['mobility'] },
  ],
  4: [
    { weekday: 0, kind: 'run_A', optional: false, countsTowardGoal: true, addons: ['runner_armor'] },
    { weekday: 1, kind: 'strength_A', optional: false, countsTowardGoal: true, addons: ['balance', 'mobility'] },
    { weekday: 2, kind: 'mobility', optional: true, countsTowardGoal: false, addons: [] },
    { weekday: 3, kind: 'run_B', optional: false, countsTowardGoal: true, addons: ['mobility'] },
    { weekday: 4, kind: 'strength_B', optional: false, countsTowardGoal: true, addons: ['balance', 'mobility'] },
    { weekday: 5, kind: 'rest', optional: false, countsTowardGoal: false, addons: [] },
    { weekday: 6, kind: 'run_L', optional: false, countsTowardGoal: true, addons: ['runner_armor', 'mobility'] },
  ],
  5: [
    { weekday: 0, kind: 'run_A', optional: false, countsTowardGoal: true, addons: ['runner_armor'] },
    { weekday: 1, kind: 'strength_A', optional: false, countsTowardGoal: true, addons: ['balance', 'mobility'] },
    { weekday: 2, kind: 'run_B', optional: false, countsTowardGoal: true, addons: ['mobility'] },
    { weekday: 3, kind: 'mobility', optional: false, countsTowardGoal: true, addons: ['balance'] },
    { weekday: 4, kind: 'strength_B', optional: false, countsTowardGoal: true, addons: ['balance', 'mobility'] },
    { weekday: 5, kind: 'strength_C', optional: false, countsTowardGoal: true, addons: ['mobility'] },
    { weekday: 6, kind: 'run_L', optional: false, countsTowardGoal: true, addons: ['mobility'] },
  ],
}

export const KIND_HE: Record<SessionKind, string> = {
  run_A: 'ריצה A',
  run_B: 'ריצה B',
  run_L: 'ריצה ארוכה',
  strength_A: 'כוח A',
  strength_B: 'כוח B',
  strength_C: 'כוח C קצר',
  mobility: 'ניידות',
  min10: 'אימון מינימלי',
  rest: 'מנוחה',
  test: 'מבחן',
  goal_10k: 'יעד 10 ק״מ',
}
