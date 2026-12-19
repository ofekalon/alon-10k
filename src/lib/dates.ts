export const WEEKDAY_HE = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת']

export function isoDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function parseIso(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

export function addDays(iso: string, days: number): string {
  const d = parseIso(iso)
  d.setDate(d.getDate() + days)
  return isoDate(d)
}

export function daysBetween(fromIso: string, toIso: string): number {
  const a = parseIso(fromIso).getTime()
  const b = parseIso(toIso).getTime()
  return Math.round((b - a) / 86400000)
}

export function startOfWeekSunday(iso: string): string {
  const d = parseIso(iso)
  d.setDate(d.getDate() - d.getDay())
  return isoDate(d)
}

export function formatHeDate(iso: string): string {
  const d = parseIso(iso)
  return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`
}

export function todayIso(): string {
  return isoDate(new Date())
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n))
}

export function formatClock(totalSec: number): string {
  const s = Math.max(0, Math.ceil(totalSec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

export function formatMinutes(totalSec: number): string {
  const m = Math.round(totalSec / 60)
  return `${m} דק׳`
}
