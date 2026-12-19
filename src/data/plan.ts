import type { RunBlock, RunSession, WeekPlan } from '../types'

function rw(runMin: number, walkMin: number, n: number): RunBlock {
  return {
    segments: [
      { type: 'run', seconds: Math.round(runMin * 60) },
      { type: 'walk', seconds: Math.round(walkMin * 60) },
    ],
    repeat: n,
  }
}

function run(min: number, type: RunSession['blocks'][0]['segments'][0]['type'] = 'run'): RunBlock {
  return { segments: [{ type, seconds: Math.round(min * 60) }] }
}

function strides(n: number): RunBlock {
  return {
    segments: [
      { type: 'stride', seconds: 20, label: 'האצה' },
      { type: 'walk', seconds: 75, label: 'התאוששות' },
    ],
    repeat: n,
  }
}

function session(
  id: RunSession['id'],
  blocks: RunBlock[],
  summaryHe: string,
  extra?: Partial<RunSession>,
): RunSession {
  return {
    id,
    blocks,
    warmup: 'routine_warmup_run',
    cooldown: 'routine_cooldown',
    addons: id === 'run_B' ? [] : ['runner_armor'],
    targetRpe: extra?.targetRpe ?? [3, 4],
    notesHe: extra?.notesHe ?? 'קצב שיחה. לסיים עם תחושה שעוד נשאר לך.',
    isDistanceGoal: extra?.isDistanceGoal,
    summaryHe,
  }
}

function week(
  n: number,
  phase: WeekPlan['phase'],
  kind: WeekPlan['kind'],
  runA: RunSession,
  runB: RunSession,
  runL: RunSession,
  hint: string,
  sets: number,
  mobilityHe: string,
  balance: string,
  weeklyRunHe: string,
  milestoneHe?: string,
): WeekPlan {
  return {
    week: n,
    phase,
    kind,
    runs: { run_A: runA, run_B: runB, run_L: runL },
    strengthLevelHint: hint,
    strengthSets: sets,
    mobilityHe,
    balanceLevelHint: balance,
    weeklyRunHe,
    milestoneHe,
  }
}

export const PHASE_HE: Record<1 | 2 | 3 | 4, string> = {
  1: 'בסיס והסתגלות גידים',
  2: 'בנייה עד 5 ק״מ',
  3: 'מ-5 ק״מ ל-8 ק״מ',
  4: 'מ-8 ק״מ ל-10 ק״מ',
}

export const DELOAD_WEEKS = [4, 8, 12, 16, 20]
export const MILESTONE_WEEKS: Record<number, string> = {
  6: '6 דק׳ ריצה רצופה',
  12: '5 ק״מ',
  18: 'כ-8 ק״מ',
  24: '10 ק״מ',
}

export const WEEKS: WeekPlan[] = [
  week(1, 1, 'normal', session('run_A', [rw(1, 2, 6)], "ריצה 1' / הליכה 2' × 6"), session('run_B', [rw(1, 2, 5)], "ריצה 1' / הליכה 2' × 5"), session('run_L', [rw(1, 2, 7)], "ריצה 1' / הליכה 2' × 7"), 'B1 בכל הסולמות', 2, 'ניידות 10 דק׳ 3× בשבוע', 'B1–B3', '~35 דק׳'),
  week(2, 1, 'normal', session('run_A', [rw(1.5, 2, 6)], "ריצה 1.5' / הליכה 2' × 6"), session('run_B', [rw(1, 2, 7)], "ריצה 1' / הליכה 2' × 7"), session('run_L', [rw(2, 2, 6)], "ריצה 2' / הליכה 2' × 6"), 'B1–B2', 2, 'ניידות 10 דק׳', 'B1–B3', '~42 דק׳'),
  week(3, 1, 'normal', session('run_A', [rw(2, 2, 6)], "ריצה 2' / הליכה 2' × 6"), session('run_B', [rw(2, 1.5, 6)], "ריצה 2' / הליכה 1.5' × 6"), session('run_L', [rw(3, 2, 5)], "ריצה 3' / הליכה 2' × 5"), 'B2', 2, 'ניידות 10 דק׳', 'B1–B3', '~45 דק׳'),
  week(4, 1, 'deload', session('run_A', [rw(2, 2, 5)], "ריצה 2' / הליכה 2' × 5"), session('run_B', [rw(1.5, 2, 5)], "ריצה 1.5' / הליכה 2' × 5"), session('run_L', [rw(2, 2, 5)], "ריצה 2' / הליכה 2' × 5"), 'הקלה — סט אחד פחות', 1, 'ניידות קלה', 'B1–B3', '~35 דק׳', 'שבוע הקלה'),
  week(5, 1, 'normal', session('run_A', [rw(4, 2, 4)], "ריצה 4' / הליכה 2' × 4"), session('run_B', [rw(3, 2, 5)], "ריצה 3' / הליכה 2' × 5"), session('run_L', [rw(5, 2, 4)], "ריצה 5' / הליכה 2' × 4"), 'B2–B3', 2, 'ניידות + 90/90', 'B3–I1', '~50 דק׳'),
  week(6, 1, 'normal', session('run_A', [rw(5, 2, 4)], "ריצה 5' / הליכה 2' × 4"), session('run_B', [rw(5, 2, 3)], "ריצה 5' / הליכה 2' × 3"), session('run_L', [rw(6, 2, 3), run(4)], "ריצה 6' / הליכה 2' × 3 + ריצה 4'"), 'B3 → תחילת I', 2, 'ניידות + סקוואט עמוק', 'B3–I1', '~55 דק׳', 'אבן דרך: 6 דק׳ ריצה רצופה'),
  week(7, 2, 'normal', session('run_A', [rw(7, 2, 3)], "ריצה 7' / הליכה 2' × 3"), session('run_B', [rw(6, 2, 3)], "ריצה 6' / הליכה 2' × 3"), session('run_L', [rw(8, 2, 3)], "ריצה 8' / הליכה 2' × 3"), 'I1', 2, 'ניידות', 'B3–I1', '~55 דק׳'),
  week(8, 2, 'deload', session('run_A', [rw(5, 2, 3)], "ריצה 5' / הליכה 2' × 3"), session('run_B', [rw(5, 2, 3)], "ריצה 5' / הליכה 2' × 3"), session('run_L', [rw(6, 2, 3)], "ריצה 6' / הליכה 2' × 3"), 'הקלה', 2, 'ניידות קלה', 'B3–I1', '~40 דק׳', 'שבוע הקלה'),
  week(9, 2, 'normal', session('run_A', [rw(10, 2, 2), run(5)], "ריצה 10' / הליכה 2' × 2 + ריצה 5'"), session('run_B', [rw(8, 2, 3)], "ריצה 8' / הליכה 2' × 3"), session('run_L', [rw(12, 3, 2)], "ריצה 12' / הליכה 3' × 2"), 'I1–I2', 3, 'דגש קרסול ומכופפי ירך', 'I1–I2', '~60 דק׳'),
  week(10, 2, 'normal', session('run_A', [rw(12, 2, 2)], "ריצה 12' / הליכה 2' × 2"), session('run_B', [rw(10, 2, 2)], "ריצה 10' / הליכה 2' × 2"), session('run_L', [run(15), { segments: [{ type: 'walk', seconds: 180 }] }, run(10)], "ריצה 15' / הליכה 3' / ריצה 10'"), 'I2', 3, 'ניידות', 'I1–I2', '~60 דק׳'),
  week(11, 2, 'normal', session('run_A', [run(15), { segments: [{ type: 'walk', seconds: 120 }] }, run(10)], "ריצה 15' / הליכה 2' / ריצה 10'"), session('run_B', [rw(12, 2, 2)], "ריצה 12' / הליכה 2' × 2"), session('run_L', [run(20), { segments: [{ type: 'walk', seconds: 120 }] }, run(8)], "ריצה 20' / הליכה 2' / ריצה 8'"), 'I2–I3', 3, 'ניידות', 'I1–I2', '~65 דק׳'),
  week(12, 2, 'test', session('run_A', [run(12), { segments: [{ type: 'walk', seconds: 120 }] }, run(8)], "ריצה 12' / הליכה 2' / ריצה 8'"), session('run_B', [run(10)], "ריצה 10'"), session('run_L', [rw(8, 1, 4), run(3)], 'ריצת 5 ק״מ נוחה — רציפה או עם הליכות קצרות', { isDistanceGoal: true, notesHe: 'לא למדוד זמן כמטרה. השלמת 5 ק״מ היא ההצלחה.', targetRpe: [3, 5] }), 'הקלה + מבחן', 2, 'ניידות + מבחן שיווי משקל', 'I1–I2', '~55 דק׳', 'אבן דרך: 5 ק״מ'),
  week(13, 3, 'normal', session('run_A', [run(20)], "ריצה 20'"), session('run_B', [run(15), strides(4)], "ריצה 15' + האצות 4×20 שנ׳", { targetRpe: [3, 6] }), session('run_L', [run(25)], "ריצה 25'"), 'I3', 3, 'ניידות + המתיחה הגדולה', 'I2–I3', '~62 דק׳'),
  week(14, 3, 'normal', session('run_A', [run(22)], "ריצה 22'"), session('run_B', [run(18), strides(4)], "ריצה 18' + האצות 4×20 שנ׳", { targetRpe: [3, 6] }), session('run_L', [run(30)], "ריצה 30'"), 'I3 → A', 3, 'ניידות', 'I2–I3', '~72 דק׳'),
  week(15, 3, 'normal', session('run_A', [run(25)], "ריצה 25'"), session('run_B', [run(20), strides(5)], "ריצה 20' + האצות 5×20 שנ׳", { targetRpe: [3, 6] }), session('run_L', [run(35)], "ריצה 35'"), 'A לפי יכולת', 3, 'ניידות', 'I2–I3', '~82 דק׳'),
  week(16, 3, 'deload', session('run_A', [run(20)], "ריצה 20'"), session('run_B', [run(15)], "ריצה 15'"), session('run_L', [run(28)], "ריצה 28'"), 'הקלה', 2, 'ניידות קלה', 'I2–I3', '~63 דק׳', 'שבוע הקלה'),
  week(17, 3, 'normal', session('run_A', [run(28)], "ריצה 28'"), session('run_B', [run(22), strides(5)], "ריצה 22' + האצות 5×20 שנ׳", { targetRpe: [3, 6] }), session('run_L', [run(40)], "ריצה 40'"), 'A', 3, 'ניידות', 'A1–A2', '~92 דק׳'),
  week(18, 3, 'normal', session('run_A', [run(30)], "ריצה 30'"), session('run_B', [run(25), strides(6)], "ריצה 25' + האצות 6×20 שנ׳", { targetRpe: [3, 6] }), session('run_L', [run(48)], "ריצה 48'"), 'A + מבחן', 3, 'ניידות', 'A1–A2', '~105 דק׳', 'אבן דרך: כ-7–8 ק״מ'),
  week(19, 4, 'normal', session('run_A', [run(30)], "ריצה 30'"), session('run_B', [run(25), run(6, 'tempo')], "ריצה 25' + 6' בקצב בינוני", { targetRpe: [4, 6] }), session('run_L', [run(52)], "ריצה 52'"), 'A', 3, 'ניידות', 'A1–A2', '~113 דק׳'),
  week(20, 4, 'deload', session('run_A', [run(25)], "ריצה 25'"), session('run_B', [run(20)], "ריצה 20'"), session('run_L', [run(40)], "ריצה 40'"), 'הקלה', 2, 'ניידות קלה', 'A1–A2', '~85 דק׳', 'שבוע הקלה'),
  week(21, 4, 'normal', session('run_A', [run(32)], "ריצה 32'"), session('run_B', [run(25), run(8, 'tempo')], "ריצה 25' + 8' בקצב בינוני", { targetRpe: [4, 6] }), session('run_L', [run(58)], "ריצה 58'"), 'A', 3, 'ניידות', 'A2–A3', '~123 דק׳'),
  week(22, 4, 'normal', session('run_A', [run(35)], "ריצה 35'"), session('run_B', [run(28), strides(6)], "ריצה 28' + האצות 6×20 שנ׳", { targetRpe: [3, 6] }), session('run_L', [run(65)], "ריצה 65' או עד 10 ק״מ", { notesHe: 'חזרה גנרלית. אם מגיעים ל-10 ק״מ — לעצור ב-10.' }), 'A', 2, 'ניידות', 'A2–A3', '~130 דק׳', 'חזרה גנרלית'),
  week(23, 4, 'normal', session('run_A', [run(30)], "ריצה 30'"), session('run_B', [run(25)], "ריצה 25'"), session('run_L', [run(55)], "ריצה 55'"), 'A', 2, 'לשמור על שגרה', 'A2–A3', '~110 דק׳', 'איחוד — לשמור על טריות'),
  week(24, 4, 'goal', session('run_A', [run(25)], "ריצה 25' קלה"), session('run_B', [run(15), strides(3)], "ריצה 15' + האצות 3×20 שנ׳"), session('run_L', [rw(9, 1, 8)], 'ריצת יעד 10 ק״מ — רציף או ריצה-הליכה מתוכננת', { isDistanceGoal: true, notesHe: 'השלמת המרחק היא היעד, לא הזמן. ריצה-הליכה מתוכננת נחשבת הצלחה מלאה.', targetRpe: [3, 5] }), 'תחזוקה', 2, 'מבחני סיום', 'A2–A3', 'יעד 10 ק״מ', 'יעד: 10 ק״מ'),
]

export function getWeek(n: number): WeekPlan {
  const w = WEEKS[Math.min(24, Math.max(1, n)) - 1]
  if (!w) throw new Error('week missing')
  return w
}

export function flattenRun(session: RunSession, includeBookends = true): { type: RunSession['blocks'][0]['segments'][0]['type']; seconds: number; labelHe: string; round?: number; rounds?: number }[] {
  const out: { type: RunSession['blocks'][0]['segments'][0]['type']; seconds: number; labelHe: string; round?: number; rounds?: number }[] = []
  if (includeBookends) {
    out.push({ type: 'warmup', seconds: 240, labelHe: 'חימום · הליכה' })
    out.push({ type: 'walk_fast', seconds: 120, labelHe: 'חימום · הליכה מהירה' })
  }
  for (const block of session.blocks) {
    const rounds = block.repeat ?? 1
    for (let r = 1; r <= rounds; r += 1) {
      for (const seg of block.segments) {
        out.push({
          type: seg.type,
          seconds: seg.seconds,
          labelHe: labelFor(seg.type, seg.label),
          round: rounds > 1 ? r : undefined,
          rounds: rounds > 1 ? rounds : undefined,
        })
      }
    }
  }
  if (includeBookends) {
    out.push({ type: 'cooldown', seconds: 180, labelHe: 'שחרור · הליכה' })
  }
  return out
}

function labelFor(type: string, custom?: string): string {
  if (custom) return custom
  if (type === 'run') return 'ריצה'
  if (type === 'walk') return 'הליכה'
  if (type === 'stride') return 'האצה'
  if (type === 'tempo') return 'קצב בינוני'
  if (type === 'walk_fast') return 'הליכה מהירה'
  if (type === 'warmup') return 'חימום'
  if (type === 'cooldown') return 'שחרור'
  return type
}

export function mainRunSeconds(session: RunSession): number {
  return flattenRun(session, false).reduce((sum, s) => sum + s.seconds, 0)
}
