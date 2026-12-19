export interface Routine {
  id: string
  nameHe: string
  minutes: number
  exerciseIds: string[]
}

export const ROUTINES: Record<string, Routine> = {
  routine_warmup_run: {
    id: 'routine_warmup_run',
    nameHe: 'חימום לריצה',
    minutes: 7,
    exerciseIds: ['wu_walk_build', 'wu_leg_swing_fb', 'wu_ankle_circles', 'wu_lunge_twist', 'wu_calf_pump'],
  },
  routine_warmup_strength: {
    id: 'routine_warmup_strength',
    nameHe: 'חימום לכוח',
    minutes: 5,
    exerciseIds: ['wu_march', 'wu_arm_circles', 'mob_cat_cow', 'wu_hip_circles', 'squat_box', 'push_wall'],
  },
  routine_cooldown: {
    id: 'routine_cooldown',
    nameHe: 'שחרור',
    minutes: 5,
    exerciseIds: ['wu_walk_build', 'st_calf_straight', 'st_hamstring_supine', 'st_quad_standing', 'st_hip_flexor_kneel'],
  },
  routine_mobility_10: {
    id: 'routine_mobility_10',
    nameHe: 'ניידות 10 דקות',
    minutes: 10,
    exerciseIds: ['mob_cat_cow', 'mob_thoracic_rotation', 'mob_wall_slides', 'mob_ankle_knee_wall', 'mob_hip_90_90', 'mob_deep_squat_hold', 'st_calf_straight', 'st_figure4'],
  },
  routine_balance_5: {
    id: 'routine_balance_5',
    nameHe: 'שיווי משקל 5 דקות',
    minutes: 5,
    exerciseIds: ['bal_single_support', 'bal_tandem', 'bal_heel_toe_walk'],
  },
  runner_armor: {
    id: 'runner_armor',
    nameHe: 'שריון רץ',
    minutes: 6,
    exerciseIds: ['calf_double', 'tib_raise_wall', 'clamshell'],
  },
}

export const MIN10 = {
  run: {
    titleHe: 'מינימום ריצה',
    blocks: [
      { type: 'walk_fast' as const, seconds: 180, labelHe: 'הליכה מהירה' },
      { type: 'run' as const, seconds: 60, labelHe: 'ריצה' },
      { type: 'walk' as const, seconds: 60, labelHe: 'הליכה' },
      { type: 'run' as const, seconds: 60, labelHe: 'ריצה' },
      { type: 'walk' as const, seconds: 60, labelHe: 'הליכה' },
      { type: 'run' as const, seconds: 60, labelHe: 'ריצה' },
      { type: 'walk' as const, seconds: 60, labelHe: 'הליכה' },
    ],
  },
  strengthIds: ['squat_box', 'push_wall', 'pull_superman_pull', 'core_plank_knee', 'bal_single_support'],
}
