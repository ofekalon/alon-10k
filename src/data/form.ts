import type { Exercise, FormGuide, Pattern } from '../types'

const MUSCLES: Record<Pattern, string[]> = {
  push: ['חזה', 'כתפיים', 'יד אחורית'],
  shoulder: ['כתפיים', 'ליבה'],
  pull: ['גב עליון', 'שכמות', 'ידיים'],
  grip: ['אמות', 'אחיזה'],
  squat: ['ירכיים', 'ישבן', 'ברכיים'],
  hinge: ['ישבן', 'ירך אחורית', 'גב תחתון'],
  runner_armor: ['שוק', 'קרסול', 'ישבן אמצעי'],
  core: ['ליבה', 'בטן'],
  balance: ['קרסול', 'ירך', 'ליבה'],
  mobility: ['מפרקים', 'גמישות'],
}

const BREATH: Record<Pattern, string> = {
  push: 'שאיפה בירידה, נשיפה בדחיפה.',
  shoulder: 'שאיפה בירידה, נשיפה בדחיפה למעלה.',
  pull: 'שאיפה בפתיחה, נשיפה במשיכה.',
  grip: 'נשימה רגועה בזמן ההחזקה.',
  squat: 'שאיפה בירידה, נשיפה בעלייה.',
  hinge: 'שאיפה בירידת האגן, נשיפה בכיווץ הישבן.',
  runner_armor: 'נשימה רציפה, בלי לעצור אוויר.',
  core: 'נשימה שקטה לבטן, בלי לעצור אוויר.',
  balance: 'נשימה רגועה, מבט לנקודה קבועה.',
  mobility: 'נשיפה ארוכה בזמן המתיחה.',
}

export function formGuide(ex: Exercise): FormGuide {
  const cues = ex.cuesHe
  return {
    musclesHe: MUSCLES[ex.pattern],
    startHe: cues[0] ?? 'עמדו יציב, גוף ארוך ונשימה חופשית.',
    performHe: cues[1] ?? cues[0] ?? 'בצעו את התנועה לאט ובשליטה.',
    focusHe: cues[2] ?? cues[cues.length - 1] ?? 'שמרו על קו גוף ישר ואל תמהרו.',
    breathHe: BREATH[ex.pattern],
  }
}
