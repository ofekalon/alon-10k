import type { Exercise, Pattern } from '../types'
import { YOUTUBE_IDS } from './youtube'

const LADDERS: Record<string, string[]> = {
  push: [
    'push_wall',
    'push_incline_high',
    'push_incline_low',
    'push_knee',
    'push_full',
    'push_tempo',
    'push_feet_elevated',
    'push_diamond',
    'push_archer',
  ],
  shoulder: ['pike_incline', 'pike_floor', 'pike_feet_elevated'],
  pull: [
    'pull_prone_ytw',
    'pull_superman_pull',
    'pull_floor_slides',
    'pull_towel_isometric',
    'pull_towel_row_post',
    'pull_table_row',
    'pull_table_row_straight',
    'pull_table_row_feet_elevated',
    'pull_table_row_single',
  ],
  squat: [
    'squat_sit_to_stand',
    'squat_box',
    'squat_bw',
    'squat_tempo',
    'squat_split',
    'squat_reverse_lunge',
    'squat_bulgarian',
    'squat_step_down',
    'squat_assisted_pistol',
  ],
  hinge: [
    'hinge_wall',
    'hinge_good_morning',
    'bridge_glute',
    'bridge_march',
    'bridge_single',
    'rdl_single_supported',
    'rdl_single',
    'hip_thrust_couch',
    'hip_thrust_single',
  ],
  calf: ['calf_double', 'calf_single_supported', 'calf_single', 'calf_eccentric_step', 'calf_bent_knee', 'calf_eccentric_bent_step'],
  tib: ['tib_raise_wall', 'tib_raise_far'],
  glute_med: ['abduct_side_lying', 'clamshell', 'abduct_standing', 'lateral_step', 'single_leg_hop_small'],
  core: [
    'core_dead_bug',
    'core_bird_dog',
    'core_plank_knee',
    'core_plank',
    'core_side_plank_knee',
    'core_side_plank',
    'core_plank_shoulder_tap',
    'core_dead_bug_slow',
    'core_hollow',
    'core_bear_hold',
  ],
  balance: [
    'bal_feet_together',
    'bal_tandem',
    'bal_single_support',
    'bal_single',
    'bal_single_head_turn',
    'bal_single_eyes_closed',
    'bal_single_reach',
    'bal_cushion',
    'bal_single_rdl',
  ],
}

function ex(partial: Exercise): Exercise {
  return partial
}

export const EXERCISES: Exercise[] = [
  ex({ id: 'push_wall', pattern: 'push', level: 'B1', nameHe: 'שכיבות סמיכה על הקיר', cuesHe: ['ידיים על הקיר בגובה חזה, רחב מעט מהכתפיים', 'גוף ישר מהראש לעקבים', 'לרדת עד שהאף כמעט נוגע בקיר', 'לדחוף חזרה בלי לקרוס בכתפיים'], mistakesHe: ['אגן שוקע', 'מרפקים נפתחים לצדדים'], dose: { sets: 2, reps: [10, 15] }, harderId: 'push_incline_high', equipmentHe: 'קיר', anim: 'push', youtubeQuery: 'wall push ups form', ladder: LADDERS.push }),
  ex({ id: 'push_incline_high', pattern: 'push', level: 'B2', nameHe: 'שכיבות סמיכה בשיפוע גבוה', cuesHe: ['ידיים על שולחן או משענת ספה יציבה', 'גוף בקו אחד', 'מרפקים בזווית כ-45°', 'ירידה ב-2 שניות'], mistakesHe: ['שולחן זז', 'ראש נופל'], dose: { sets: 2, reps: [8, 12] }, easierId: 'push_wall', harderId: 'push_incline_low', equipmentHe: 'שולחן יציב', safetyHe: 'רק משטח יציב שלא זז', anim: 'push', youtubeQuery: 'incline push ups table form', ladder: LADDERS.push }),
  ex({ id: 'push_incline_low', pattern: 'push', level: 'B3', nameHe: 'שכיבות סמיכה בשיפוע נמוך', cuesHe: ['ידיים על כיסא או מדרגה', 'אותו קו גוף כמו בשיפוע גבוה', 'חזה יורד לכיוון המשטח'], dose: { sets: 2, reps: [8, 12] }, easierId: 'push_incline_high', harderId: 'push_knee', equipmentHe: 'כיסא יציב', anim: 'push', youtubeQuery: 'low incline push ups chair', ladder: LADDERS.push }),
  ex({ id: 'push_knee', pattern: 'push', level: 'I1', nameHe: 'שכיבות סמיכה על הברכיים', cuesHe: ['ברכיים על מגבת', 'ירכיים בקו עם הגוף, לא לשבת אחורה', 'חזה יורד לרצפה'], dose: { sets: 3, reps: [8, 12] }, easierId: 'push_incline_low', harderId: 'push_full', equipmentHe: 'מגבת', anim: 'push', youtubeQuery: 'knee push ups form', ladder: LADDERS.push }),
  ex({ id: 'push_full', pattern: 'push', level: 'I2', nameHe: 'שכיבות סמיכה מלאות', cuesHe: ['כפות ידיים מתחת לכתפיים', 'בטן וישבן מכווצים', 'חזה יורד למרחק אגרוף מהרצפה'], dose: { sets: 3, reps: [6, 10] }, easierId: 'push_knee', harderId: 'push_tempo', anim: 'push', youtubeQuery: 'full push up form', ladder: LADDERS.push }),
  ex({ id: 'push_tempo', pattern: 'push', level: 'I3', nameHe: 'שכיבות סמיכה בטמפו 3-1-1', cuesHe: ['3 שניות ירידה', 'עצירה של שנייה למטה', 'עלייה של שנייה'], dose: { sets: 3, reps: [6, 10] }, easierId: 'push_full', harderId: 'push_feet_elevated', anim: 'push', youtubeQuery: 'tempo push ups 3-1-1', ladder: LADDERS.push }),
  ex({ id: 'push_feet_elevated', pattern: 'push', level: 'A1', nameHe: 'שכיבות סמיכה עם רגליים מוגבהות', cuesHe: ['רגליים על כיסא או ספה', 'קו גוף ישר', 'לא לקעור בגב התחתון'], dose: { sets: 3, reps: [6, 10] }, easierId: 'push_tempo', harderId: 'push_diamond', equipmentHe: 'כיסא', anim: 'push', youtubeQuery: 'feet elevated push ups', ladder: LADDERS.push }),
  ex({ id: 'push_diamond', pattern: 'push', level: 'A2', nameHe: 'שכיבות סמיכה יהלום', cuesHe: ['ידיים קרובות מתחת לחזה', 'מרפקים צמודים לגוף', 'ליבה יציבה'], dose: { sets: 3, reps: [6, 10] }, easierId: 'push_feet_elevated', harderId: 'push_archer', anim: 'push', youtubeQuery: 'diamond push ups form', ladder: LADDERS.push }),
  ex({ id: 'push_archer', pattern: 'push', level: 'A3', nameHe: 'שכיבות סמיכה קשת', cuesHe: ['ידיים רחבות', 'יורדים לצד אחד', 'היד השנייה ישרה'], dose: { sets: 3, reps: [4, 6], perSide: true }, easierId: 'push_diamond', anim: 'push', youtubeQuery: 'archer push ups form', ladder: LADDERS.push }),

  ex({ id: 'pike_incline', pattern: 'shoulder', level: 'B', nameHe: 'שכיבות סמיכה פייק בשיפוע', cuesHe: ['ידיים על כיסא, אגן גבוה', 'ראש יורד בין הידיים', 'מרפקים אחורה'], dose: { sets: 2, reps: [8, 10] }, harderId: 'pike_floor', equipmentHe: 'כיסא', anim: 'push', youtubeQuery: 'incline pike push ups', ladder: LADDERS.shoulder }),
  ex({ id: 'pike_floor', pattern: 'shoulder', level: 'I', nameHe: 'שכיבות סמיכה פייק על הרצפה', cuesHe: ['אגן גבוה כמו V הפוך', 'מרפקים אחורה', 'ראש יורד בין כפות הידיים'], dose: { sets: 3, reps: [6, 10] }, easierId: 'pike_incline', harderId: 'pike_feet_elevated', anim: 'push', youtubeQuery: 'pike push ups form', ladder: LADDERS.shoulder }),
  ex({ id: 'pike_feet_elevated', pattern: 'shoulder', level: 'A', nameHe: 'פייק עם רגליים על כיסא', cuesHe: ['ככל שהאגן מעל הכתפיים — קשה יותר', 'צוואר ניטרלי', 'דחיפה למעלה בלי לקרוס'], dose: { sets: 3, reps: [5, 8] }, easierId: 'pike_floor', equipmentHe: 'כיסא', anim: 'push', youtubeQuery: 'feet elevated pike push ups', ladder: LADDERS.shoulder }),

  ex({ id: 'pull_prone_ytw', pattern: 'pull', level: 'B1', nameHe: 'שכיבה על הבטן — הרמות Y-T-W', cuesHe: ['מצח על מגבת', 'ידיים ב-Y, אחר כך T, אחר כך W', 'להרים ידיים וחזה מעט', 'לקרב שכמות'], dose: { sets: 2, reps: [6, 10] }, harderId: 'pull_superman_pull', equipmentHe: 'מגבת', anim: 'pull', youtubeQuery: 'prone Y T W raise exercise', ladder: LADDERS.pull }),
  ex({ id: 'pull_superman_pull', pattern: 'pull', level: 'B2', nameHe: 'סופרמן עם משיכה', cuesHe: ['על הבטן, ידיים קדימה', 'להרים חזה ידיים ורגליים מעט', 'למשוך מרפקים לאחור לצלעות'], dose: { sets: 2, reps: [8, 12] }, easierId: 'pull_prone_ytw', harderId: 'pull_floor_slides', anim: 'pull', youtubeQuery: 'superman pull exercise form', ladder: LADDERS.pull }),
  ex({ id: 'pull_floor_slides', pattern: 'pull', level: 'B3', nameHe: 'החלקות על הרצפה', cuesHe: ['על הבטן, ידיים ישרות קדימה', 'להחליק לצדדים ואז לצידי הגוף', 'שכמות מתקרבות'], dose: { sets: 2, reps: [10, 15] }, easierId: 'pull_superman_pull', harderId: 'pull_towel_isometric', anim: 'pull', youtubeQuery: 'prone floor slides reverse snow angel', ladder: LADDERS.pull }),
  ex({ id: 'pull_towel_isometric', pattern: 'pull', level: 'B4', nameHe: 'משיכת מגבת איזומטרית', cuesHe: ['מגבת מתוחה מול החזה', 'למשוך לצדדים חזק', 'לקרב שכמות ולהחזיק'], dose: { sets: 3, seconds: [15, 30] }, easierId: 'pull_floor_slides', harderId: 'pull_towel_row_post', equipmentHe: 'מגבת', anim: 'pull', youtubeQuery: 'towel isometric pull apart', ladder: LADDERS.pull }),
  ex({ id: 'pull_towel_row_post', pattern: 'pull', level: 'I1', nameHe: 'חתירה עם מגבת סביב עמוד', cuesHe: ['עמוד או מעקה יציב בלבד', 'להישען אחורה ולמשוך חזה לעמוד', 'ככל שהרגליים קדימה — קשה יותר'], dose: { sets: 3, reps: [8, 12] }, easierId: 'pull_towel_isometric', harderId: 'pull_table_row', equipmentHe: 'מגבת + עמוד יציב', safetyHe: 'רק עמוד או מעקה מקובע', anim: 'pull', youtubeQuery: 'towel row around pole', ladder: LADDERS.pull }),
  ex({ id: 'pull_table_row', pattern: 'pull', level: 'I2', nameHe: 'חתירה מתחת לשולחן', cuesHe: ['שולחן יציב וכבד שלא זז', 'גוף ישר, למשוך חזה לשולחן', 'ברכיים כפופות = קל יותר'], dose: { sets: 3, reps: [6, 12] }, easierId: 'pull_towel_row_post', harderId: 'pull_table_row_straight', equipmentHe: 'שולחן יציב', safetyHe: 'אם השולחן זז — לעבור לחלופה על הרצפה', anim: 'pull', youtubeQuery: 'inverted table row bodyweight', ladder: LADDERS.pull }),
  ex({ id: 'pull_table_row_straight', pattern: 'pull', level: 'A1', nameHe: 'חתירה מתחת לשולחן — רגליים ישרות', cuesHe: ['עקבים על הרצפה', 'גוף ישר כקרש', 'חזה עולה לשולחן'], dose: { sets: 3, reps: [6, 10] }, easierId: 'pull_table_row', harderId: 'pull_table_row_feet_elevated', equipmentHe: 'שולחן יציב', anim: 'pull', youtubeQuery: 'straight leg inverted table row', ladder: LADDERS.pull }),
  ex({ id: 'pull_table_row_feet_elevated', pattern: 'pull', level: 'A2', nameHe: 'חתירה מתחת לשולחן — רגליים מוגבהות', cuesHe: ['רגליים על כיסא', 'גוף ישר', 'משיכה עד שהחזה קרוב לשולחן'], dose: { sets: 3, reps: [6, 10] }, easierId: 'pull_table_row_straight', harderId: 'pull_table_row_single', equipmentHe: 'שולחן + כיסא', anim: 'pull', youtubeQuery: 'feet elevated inverted table row', ladder: LADDERS.pull }),
  ex({ id: 'pull_table_row_single', pattern: 'pull', level: 'A3', nameHe: 'חתירה מתחת לשולחן ביד אחת', cuesHe: ['יד אחת אוחזת', 'השנייה נוגעת קלות לעזרה', 'אגן לא מסתובב'], dose: { sets: 3, reps: [4, 6], perSide: true }, easierId: 'pull_table_row_feet_elevated', equipmentHe: 'שולחן יציב', anim: 'pull', youtubeQuery: 'single arm inverted table row', ladder: LADDERS.pull }),
  ex({ id: 'pull_towel_door_row', pattern: 'pull', level: 'alt', nameHe: 'חתירה עם מגבת על דלת נעולה', cuesHe: ['רק דלת סגורה ונעולה היטב', 'לאחוז בשני הקצוות', 'להישען אחורה ולמשוך'], dose: { sets: 3, reps: [8, 12] }, equipmentHe: 'מגבת + דלת נעולה', safetyHe: 'רק אם הדלת ננעלת בבטחה', anim: 'pull', youtubeQuery: 'door towel row exercise' }),
  ex({ id: 'pull_swimmer', pattern: 'pull', level: 'alt', nameHe: 'שחיין על הבטן', cuesHe: ['על הבטן', 'להחליף ידיים מקדימה לאחור', 'תנועת שחייה רגועה'], dose: { sets: 2, reps: [10, 10], perSide: true }, anim: 'pull', youtubeQuery: 'prone swimmer exercise back', safetyHe: 'חלופה בטוחה אם אין שולחן או עמוד יציב' }),

  ex({ id: 'grip_towel_squeeze', pattern: 'grip', nameHe: 'סחיטת מגבת', cuesHe: ['לגלגל מגבת', 'לסחוט חזק', 'לנשום בזמן ההחזקה'], dose: { sets: 3, seconds: [20, 30], perSide: true }, equipmentHe: 'מגבת', anim: 'pull', youtubeQuery: 'towel squeeze grip exercise' }),
  ex({ id: 'grip_towel_wring', pattern: 'grip', nameHe: 'סחיטת מגבת בסיבוב', cuesHe: ['לסובב מגבת לשני הכיוונים', 'מרפקים קרובים לגוף'], dose: { sets: 2, seconds: [30, 30] }, equipmentHe: 'מגבת', anim: 'pull', youtubeQuery: 'towel wring grip exercise' }),
  ex({ id: 'grip_towel_hold_row', pattern: 'grip', nameHe: 'החזקת מגבת בחתירה', cuesHe: ['האחיזה עובדת בתוך סטי החתירה', 'לא לשחרר את המגבת בין החזרות'], dose: { sets: 3, reps: [8, 12] }, equipmentHe: 'מגבת', anim: 'pull', youtubeQuery: 'towel row grip' }),

  ex({ id: 'squat_sit_to_stand', pattern: 'squat', level: 'B1', nameHe: 'קימה מכיסא', cuesHe: ['כפות רגליים ברוחב אגן', 'לקום בלי ידיים אם אפשר', 'לרדת לאט 3 שניות'], dose: { sets: 2, reps: [8, 12] }, harderId: 'squat_box', equipmentHe: 'כיסא', anim: 'squat', youtubeQuery: 'sit to stand chair exercise', ladder: LADDERS.squat }),
  ex({ id: 'squat_box', pattern: 'squat', level: 'B2', nameHe: 'סקוואט לכיסא', cuesHe: ['לרדת עד נגיעה קלה בכיסא', 'ברכיים בכיוון האצבעות', 'חזה זקוף'], dose: { sets: 2, reps: [8, 12] }, easierId: 'squat_sit_to_stand', harderId: 'squat_bw', equipmentHe: 'כיסא', anim: 'squat', youtubeQuery: 'box squat bodyweight form', ladder: LADDERS.squat }),
  ex({ id: 'squat_bw', pattern: 'squat', level: 'B3', nameHe: 'סקוואט משקל גוף', cuesHe: ['רגליים ברוחב כתפיים', 'לרדת עד ירכיים מקבילות או עומק נוח', 'חזה זקוף'], dose: { sets: 3, reps: [10, 15] }, easierId: 'squat_box', harderId: 'squat_tempo', anim: 'squat', youtubeQuery: 'bodyweight squat form', ladder: LADDERS.squat }),
  ex({ id: 'squat_tempo', pattern: 'squat', level: 'I1', nameHe: 'סקוואט בטמפו 3-1-1', cuesHe: ['3 שניות ירידה', 'עצירה למטה', 'עלייה מבוקרת'], dose: { sets: 3, reps: [8, 12] }, easierId: 'squat_bw', harderId: 'squat_split', anim: 'squat', youtubeQuery: 'tempo squat 3-1-1', ladder: LADDERS.squat }),
  ex({ id: 'squat_split', pattern: 'squat', level: 'I2', nameHe: 'סקוואט מפוצל', cuesHe: ['רגל קדימה, רגל אחורה', 'ירידה אנכית', 'ברך קדמית מעל הקרסול'], dose: { sets: 3, reps: [8, 12], perSide: true }, easierId: 'squat_tempo', harderId: 'squat_reverse_lunge', anim: 'lunge', youtubeQuery: 'split squat form', ladder: LADDERS.squat }),
  ex({ id: 'squat_reverse_lunge', pattern: 'squat', level: 'I3', nameHe: 'צעד אחורי', cuesHe: ['צעד אחורה', 'ברך אחורית יורדת לכיוון הרצפה', 'חזרה בדחיפת הרגל הקדמית'], dose: { sets: 3, reps: [8, 12], perSide: true }, easierId: 'squat_split', harderId: 'squat_bulgarian', anim: 'lunge', youtubeQuery: 'reverse lunge form', ladder: LADDERS.squat }),
  ex({ id: 'squat_bulgarian', pattern: 'squat', level: 'A1', nameHe: 'סקוואט בולגרי', cuesHe: ['רגל אחורית על כיסא', 'רוב המשקל על הרגל הקדמית', 'גוף מעט קדימה'], dose: { sets: 3, reps: [6, 10], perSide: true }, easierId: 'squat_reverse_lunge', harderId: 'squat_step_down', equipmentHe: 'כיסא', anim: 'lunge', youtubeQuery: 'bulgarian split squat form', ladder: LADDERS.squat }),
  ex({ id: 'squat_step_down', pattern: 'squat', level: 'A2', nameHe: 'ירידה איטית ממדרגה', cuesHe: ['לעמוד על מדרגה', 'לרדת לאט 3 שניות על רגל אחת', 'עקב שני נוגע קלות'], dose: { sets: 3, reps: [6, 10], perSide: true }, easierId: 'squat_bulgarian', harderId: 'squat_assisted_pistol', equipmentHe: 'מדרגה', anim: 'lunge', youtubeQuery: 'slow step down eccentric knee', ladder: LADDERS.squat }),
  ex({ id: 'squat_assisted_pistol', pattern: 'squat', level: 'A3', nameHe: 'סקוואט על רגל אחת בעזרת כיסא', cuesHe: ['לרדת לאט לרגל אחת עד כיסא', 'לקום בעזרה מינימלית', 'ברך יציבה'], dose: { sets: 3, reps: [4, 6], perSide: true }, easierId: 'squat_step_down', equipmentHe: 'כיסא', anim: 'squat', youtubeQuery: 'assisted pistol squat to chair', ladder: LADDERS.squat }),

  ex({ id: 'hinge_wall', pattern: 'hinge', level: 'B1', nameHe: 'ציר ירך לקיר', cuesHe: ['מרחק כף רגל מהקיר, גב לקיר', 'לדחוף אגן אחורה עד נגיעה', 'גב ישר'], dose: { sets: 2, reps: [10, 12] }, harderId: 'hinge_good_morning', equipmentHe: 'קיר', anim: 'hinge', youtubeQuery: 'wall hip hinge drill', ladder: LADDERS.hinge }),
  ex({ id: 'hinge_good_morning', pattern: 'hinge', level: 'B2', nameHe: 'בוקר טוב במשקל גוף', cuesHe: ['ידיים על החזה', 'אגן אחורה, גב ישר', 'לקום בכיווץ ישבן'], dose: { sets: 2, reps: [10, 12] }, easierId: 'hinge_wall', harderId: 'bridge_glute', anim: 'hinge', youtubeQuery: 'bodyweight good morning exercise', ladder: LADDERS.hinge }),
  ex({ id: 'bridge_glute', pattern: 'hinge', level: 'B3', nameHe: 'גשר ישבן', cuesHe: ['על הגב, ברכיים כפופות', 'להרים אגן עד קו ברכיים-כתפיים', 'לכווץ ישבן שנייה'], dose: { sets: 2, reps: [12, 15] }, easierId: 'hinge_good_morning', harderId: 'bridge_march', anim: 'hinge', youtubeQuery: 'glute bridge form', ladder: LADDERS.hinge }),
  ex({ id: 'bridge_march', pattern: 'hinge', level: 'I1', nameHe: 'גשר עם צעידה', cuesHe: ['להחזיק גשר', 'להרים רגל לסירוגין', 'האגן לא נופל'], dose: { sets: 3, reps: [8, 10], perSide: true }, easierId: 'bridge_glute', harderId: 'bridge_single', anim: 'hinge', youtubeQuery: 'glute bridge march', ladder: LADDERS.hinge }),
  ex({ id: 'bridge_single', pattern: 'hinge', level: 'I2', nameHe: 'גשר על רגל אחת', cuesHe: ['רגל אחת באוויר', 'להרים אגן', 'אגן ישר'], dose: { sets: 3, reps: [8, 10], perSide: true }, easierId: 'bridge_march', harderId: 'rdl_single_supported', anim: 'hinge', youtubeQuery: 'single leg glute bridge', ladder: LADDERS.hinge }),
  ex({ id: 'rdl_single_supported', pattern: 'hinge', level: 'I3', nameHe: 'דדליפט רומני על רגל אחת עם תמיכה', cuesHe: ['יד על קיר או כיסא', 'אגן אחורה, גב ישר', 'לחזור בכיווץ ישבן'], dose: { sets: 3, reps: [6, 8], perSide: true }, easierId: 'bridge_single', harderId: 'rdl_single', equipmentHe: 'קיר', anim: 'hinge', youtubeQuery: 'supported single leg romanian deadlift', ladder: LADDERS.hinge }),
  ex({ id: 'rdl_single', pattern: 'hinge', level: 'A1', nameHe: 'דדליפט רומני על רגל אחת', cuesHe: ['בלי תמיכה', 'תנועה איטית', 'מבט קדימה לשיווי משקל'], dose: { sets: 3, reps: [6, 8], perSide: true }, easierId: 'rdl_single_supported', harderId: 'hip_thrust_couch', anim: 'hinge', youtubeQuery: 'single leg romanian deadlift bodyweight', ladder: LADDERS.hinge }),
  ex({ id: 'hip_thrust_couch', pattern: 'hinge', level: 'A2', nameHe: 'דחיקת אגן עם גב על הספה', cuesHe: ['שכמות על קצה הספה', 'לדחוף אגן למעלה', 'סנטר מעט פנימה'], dose: { sets: 3, reps: [10, 12] }, easierId: 'rdl_single', harderId: 'hip_thrust_single', equipmentHe: 'ספה', anim: 'hinge', youtubeQuery: 'couch hip thrust bodyweight', ladder: LADDERS.hinge }),
  ex({ id: 'hip_thrust_single', pattern: 'hinge', level: 'A3', nameHe: 'דחיקת אגן על רגל אחת', cuesHe: ['רגל אחת על הרצפה', 'אגן עולה ישר', 'לא לקעור בגב'], dose: { sets: 3, reps: [8, 10], perSide: true }, easierId: 'hip_thrust_couch', equipmentHe: 'ספה', anim: 'hinge', youtubeQuery: 'single leg hip thrust', ladder: LADDERS.hinge }),

  ex({ id: 'calf_double', pattern: 'runner_armor', level: 'B1', nameHe: 'עליות שוק בשתי רגליים', cuesHe: ['לעלות על קצות האצבעות', 'שנייה למעלה', 'לרדת ב-2 שניות'], dose: { sets: 2, reps: [15, 20] }, harderId: 'calf_single_supported', anim: 'calf', youtubeQuery: 'double leg calf raise form', ladder: LADDERS.calf }),
  ex({ id: 'calf_single_supported', pattern: 'runner_armor', level: 'B2', nameHe: 'עליות שוק על רגל אחת עם תמיכה', cuesHe: ['יד על קיר', 'טווח מלא', 'ירידה מבוקרת'], dose: { sets: 2, reps: [10, 12], perSide: true }, easierId: 'calf_double', harderId: 'calf_single', equipmentHe: 'קיר', anim: 'calf', youtubeQuery: 'supported single leg calf raise', ladder: LADDERS.calf }),
  ex({ id: 'calf_single', pattern: 'runner_armor', level: 'I1', nameHe: 'עליות שוק על רגל אחת', cuesHe: ['בלי תמיכה או נגיעה קלה', 'טווח מלא', 'לא לקפוץ'], dose: { sets: 3, reps: [10, 12], perSide: true }, easierId: 'calf_single_supported', harderId: 'calf_eccentric_step', anim: 'calf', youtubeQuery: 'single leg calf raise', ladder: LADDERS.calf }),
  ex({ id: 'calf_eccentric_step', pattern: 'runner_armor', level: 'I2', nameHe: 'ירידת שוק אקסצנטרית ממדרגה', cuesHe: ['לעלות בשתי רגליים', 'לרדת על רגל אחת ב-3 שניות', 'מתחת לגובה המדרגה'], dose: { sets: 3, reps: [8, 12], perSide: true }, easierId: 'calf_single', harderId: 'calf_bent_knee', equipmentHe: 'מדרגה', safetyHe: 'אם יש כאב באכילס — להישאר ברצפה', anim: 'calf', youtubeQuery: 'eccentric calf raise step', ladder: LADDERS.calf }),
  ex({ id: 'calf_bent_knee', pattern: 'runner_armor', level: 'I3', nameHe: 'עליות שוק בברך כפופה', cuesHe: ['ישיבה על כיסא או עמידה עם ברכיים כפופות מעט', 'עבודה על שריר הסוליה'], dose: { sets: 3, reps: [12, 15] }, easierId: 'calf_eccentric_step', harderId: 'calf_eccentric_bent_step', anim: 'calf', youtubeQuery: 'bent knee calf raise soleus', ladder: LADDERS.calf }),
  ex({ id: 'calf_eccentric_bent_step', pattern: 'runner_armor', level: 'A', nameHe: 'ירידה אקסצנטרית בברך כפופה', cuesHe: ['כמו ירידה ממדרגה', 'ברך כפופה כ-20°', 'ירידה איטית'], dose: { sets: 3, reps: [8, 10], perSide: true }, easierId: 'calf_bent_knee', equipmentHe: 'מדרגה', anim: 'calf', youtubeQuery: 'bent knee eccentric calf raise', ladder: LADDERS.calf }),
  ex({ id: 'tib_raise_wall', pattern: 'runner_armor', level: 'B', nameHe: 'הרמות כף רגל לקיר', cuesHe: ['גב וישבן על הקיר', 'רגליים 30–50 ס״מ קדימה', 'להרים את קדמת כף הרגל ולרדת לאט'], dose: { sets: 2, reps: [15, 20] }, harderId: 'tib_raise_far', equipmentHe: 'קיר', anim: 'calf', youtubeQuery: 'tibialis raise wall', ladder: LADDERS.tib }),
  ex({ id: 'tib_raise_far', pattern: 'runner_armor', level: 'I', nameHe: 'הרמות כף רגל — רגליים רחוקות', cuesHe: ['ככל שהרגליים רחוקות מהקיר — קשה יותר', 'גב צמוד לקיר'], dose: { sets: 3, reps: [15, 25] }, easierId: 'tib_raise_wall', equipmentHe: 'קיר', anim: 'calf', youtubeQuery: 'tibialis anterior raise farther from wall', ladder: LADDERS.tib }),
  ex({ id: 'abduct_side_lying', pattern: 'runner_armor', level: 'B', nameHe: 'הרמת רגל הצידה בשכיבה', cuesHe: ['גוף ישר', 'אצבעות מעט קדימה', 'לא לגלגל אגן אחורה'], dose: { sets: 2, reps: [12, 15], perSide: true }, harderId: 'clamshell', anim: 'hinge', youtubeQuery: 'side lying hip abduction', ladder: LADDERS.glute_med }),
  ex({ id: 'clamshell', pattern: 'runner_armor', level: 'B', nameHe: 'צדפה', cuesHe: ['על הצד, ברכיים כפופות', 'לפתוח ברך עליונה', 'אגן לא מתגלגל'], dose: { sets: 2, reps: [12, 15], perSide: true }, easierId: 'abduct_side_lying', harderId: 'abduct_standing', anim: 'hinge', youtubeQuery: 'clamshell exercise form', ladder: LADDERS.glute_med }),
  ex({ id: 'abduct_standing', pattern: 'runner_armor', level: 'I', nameHe: 'הרחקת רגל בעמידה', cuesHe: ['עמידה על רגל אחת עם תמיכה', 'להרחיק את הרגל השנייה', 'אגן ישר'], dose: { sets: 2, reps: [10, 12], perSide: true }, easierId: 'clamshell', harderId: 'lateral_step', anim: 'balance', youtubeQuery: 'standing hip abduction bodyweight', ladder: LADDERS.glute_med }),
  ex({ id: 'lateral_step', pattern: 'runner_armor', level: 'I', nameHe: 'צעדים צידיים בחצי סקוואט', cuesHe: ['חצי סקוואט', 'צעדים הצידה', 'ברכיים לא קורסות פנימה'], dose: { sets: 2, reps: [8, 10], perSide: true }, easierId: 'abduct_standing', harderId: 'single_leg_hop_small', anim: 'lunge', youtubeQuery: 'lateral squat walk bodyweight', ladder: LADDERS.glute_med }),
  ex({ id: 'single_leg_hop_small', pattern: 'runner_armor', level: 'A', nameHe: 'קפיצות קטנות על רגל אחת', cuesHe: ['רק משלב 3 ורק אם רמזור ירוק', 'קפיצה נמוכה', 'נחיתה רכה ושקטה'], dose: { sets: 2, reps: [6, 8], perSide: true }, easierId: 'lateral_step', safetyHe: 'פליאומטרי עדין — לדלג אם יש כאב', anim: 'calf', youtubeQuery: 'small single leg hop quiet landing', ladder: LADDERS.glute_med }),

  ex({ id: 'core_dead_bug', pattern: 'core', level: 'B1', nameHe: 'חיפושית מתה', cuesHe: ['על הגב, ידיים למעלה, ברכיים 90°', 'גב תחתון צמוד לרצפה', 'להוריד יד ורגל נגדית לאט'], dose: { sets: 2, reps: [6, 8], perSide: true }, harderId: 'core_bird_dog', anim: 'core', youtubeQuery: 'dead bug exercise form', ladder: LADDERS.core }),
  ex({ id: 'core_bird_dog', pattern: 'core', level: 'B2', nameHe: 'ציפור-כלב', cuesHe: ['על שש', 'להושיט יד ורגל נגדית', 'אגן ישר, בלי לקעור'], dose: { sets: 2, reps: [6, 8], perSide: true }, easierId: 'core_dead_bug', harderId: 'core_plank_knee', anim: 'core', youtubeQuery: 'bird dog exercise form', ladder: LADDERS.core }),
  ex({ id: 'core_plank_knee', pattern: 'core', level: 'B3', nameHe: 'פלאנק על הברכיים', cuesHe: ['מרפקים מתחת לכתפיים', 'קו ישר מהראש לברכיים', 'לנשום'], dose: { sets: 2, seconds: [20, 30] }, easierId: 'core_bird_dog', harderId: 'core_plank', anim: 'core', youtubeQuery: 'knee plank form', ladder: LADDERS.core }),
  ex({ id: 'core_plank', pattern: 'core', level: 'I1', nameHe: 'פלאנק על האמות', cuesHe: ['גוף ישר', 'ישבן מכווץ', 'לא לשקוע באגן'], dose: { sets: 3, seconds: [20, 40] }, easierId: 'core_plank_knee', harderId: 'core_side_plank_knee', anim: 'core', youtubeQuery: 'forearm plank form', ladder: LADDERS.core }),
  ex({ id: 'core_side_plank_knee', pattern: 'core', level: 'I2', nameHe: 'פלאנק צדי על הברכיים', cuesHe: ['מרפק מתחת לכתף', 'אגן מורם', 'גוף בקו'], dose: { sets: 2, seconds: [20, 25], perSide: true }, easierId: 'core_plank', harderId: 'core_side_plank', anim: 'core', youtubeQuery: 'knee side plank form', ladder: LADDERS.core }),
  ex({ id: 'core_side_plank', pattern: 'core', level: 'I3', nameHe: 'פלאנק צדי מלא', cuesHe: ['רגליים ישרות', 'גוף בקו אחד', 'לא לקרוס בכתף'], dose: { sets: 3, seconds: [20, 30], perSide: true }, easierId: 'core_side_plank_knee', harderId: 'core_plank_shoulder_tap', anim: 'core', youtubeQuery: 'side plank form', ladder: LADDERS.core }),
  ex({ id: 'core_plank_shoulder_tap', pattern: 'core', level: 'A1', nameHe: 'פלאנק עם נגיעה בכתף', cuesHe: ['פלאנק על כפות ידיים', 'לגעת בכתף נגדית', 'אגן לא מסתובב'], dose: { sets: 3, reps: [6, 8], perSide: true }, easierId: 'core_side_plank', harderId: 'core_dead_bug_slow', anim: 'core', youtubeQuery: 'plank shoulder taps', ladder: LADDERS.core }),
  ex({ id: 'core_dead_bug_slow', pattern: 'core', level: 'A2', nameHe: 'חיפושית מתה איטית עם החזקה', cuesHe: ['3 שניות יציאה', '2 שניות החזקה', 'גב צמוד לרצפה'], dose: { sets: 3, reps: [6, 8], perSide: true }, easierId: 'core_plank_shoulder_tap', harderId: 'core_hollow', anim: 'core', youtubeQuery: 'slow dead bug with hold', ladder: LADDERS.core }),
  ex({ id: 'core_hollow', pattern: 'core', level: 'A3', nameHe: 'הולו מקוצר', cuesHe: ['גב תחתון צמוד', 'כתפיים ורגליים מורמות', 'לכופף ברכיים כדי להקל'], dose: { sets: 3, seconds: [15, 25] }, easierId: 'core_dead_bug_slow', harderId: 'core_bear_hold', anim: 'core', youtubeQuery: 'hollow body hold beginner', ladder: LADDERS.core }),
  ex({ id: 'core_bear_hold', pattern: 'core', level: 'A4', nameHe: 'דוב — החזקה על שש', cuesHe: ['ברכיים 2–5 ס״מ מהרצפה', 'גב שטוח', 'לנשום'], dose: { sets: 3, seconds: [15, 25] }, easierId: 'core_hollow', anim: 'core', youtubeQuery: 'bear hold exercise', ladder: LADDERS.core }),

  ex({ id: 'bal_feet_together', pattern: 'balance', level: 'B1', nameHe: 'עמידה ברגליים צמודות', cuesHe: ['30 שניות', 'מבט קדימה', 'ליד קיר'], dose: { sets: 2, seconds: [30, 30] }, harderId: 'bal_tandem', safetyHe: 'תמיד ליד קיר', anim: 'balance', youtubeQuery: 'feet together balance stance', ladder: LADDERS.balance }),
  ex({ id: 'bal_tandem', pattern: 'balance', level: 'B2', nameHe: 'עמידה בטור', cuesHe: ['עקב מול אצבעות', '30 שניות לכל צד'], dose: { sets: 2, seconds: [30, 30], perSide: true }, easierId: 'bal_feet_together', harderId: 'bal_single_support', anim: 'balance', youtubeQuery: 'tandem stance balance', ladder: LADDERS.balance }),
  ex({ id: 'bal_single_support', pattern: 'balance', level: 'B3', nameHe: 'עמידה על רגל אחת עם תמיכה', cuesHe: ['אצבע על הקיר', 'להוריד תמיכה בהדרגה'], dose: { sets: 2, seconds: [30, 30], perSide: true }, easierId: 'bal_tandem', harderId: 'bal_single', equipmentHe: 'קיר', anim: 'balance', youtubeQuery: 'single leg stance fingertip support', ladder: LADDERS.balance }),
  ex({ id: 'bal_single', pattern: 'balance', level: 'I1', nameHe: 'עמידה על רגל אחת', cuesHe: ['ידיים על המותניים או חופשיות', 'מבט לנקודה', 'עד 45 שניות'], dose: { sets: 3, seconds: [30, 45], perSide: true }, easierId: 'bal_single_support', harderId: 'bal_single_head_turn', anim: 'balance', youtubeQuery: 'single leg stance eyes open', ladder: LADDERS.balance }),
  ex({ id: 'bal_single_head_turn', pattern: 'balance', level: 'I2', nameHe: 'רגל אחת + סיבובי ראש', cuesHe: ['לסובב ראש ימינה-שמאלה לאט', 'גוף יציב'], dose: { sets: 2, seconds: [30, 30], perSide: true }, easierId: 'bal_single', harderId: 'bal_single_eyes_closed', anim: 'balance', youtubeQuery: 'single leg stance head turns', ladder: LADDERS.balance }),
  ex({ id: 'bal_single_eyes_closed', pattern: 'balance', level: 'I3', nameHe: 'רגל אחת בעיניים עצומות', cuesHe: ['ליד קיר לבטיחות', '10–20 שניות', 'לפקוח עיניים אם מאבדים שיווי משקל'], dose: { sets: 3, seconds: [10, 20], perSide: true }, easierId: 'bal_single_head_turn', harderId: 'bal_single_reach', safetyHe: 'ליד קיר', anim: 'balance', youtubeQuery: 'single leg stance eyes closed', ladder: LADDERS.balance }),
  ex({ id: 'bal_single_reach', pattern: 'balance', level: 'A1', nameHe: 'רגל אחת + שעון', cuesHe: ['להושיט רגל חופשית קדימה, הצידה, אחורה', 'לחזור למרכז'], dose: { sets: 2, reps: [5, 5], perSide: true }, easierId: 'bal_single_eyes_closed', harderId: 'bal_cushion', anim: 'balance', youtubeQuery: 'single leg clock reach', ladder: LADDERS.balance }),
  ex({ id: 'bal_cushion', pattern: 'balance', level: 'A2', nameHe: 'רגל אחת על כרית', cuesHe: ['משטח לא יציב', 'ליד קיר', '20–30 שניות'], dose: { sets: 3, seconds: [20, 30], perSide: true }, easierId: 'bal_single_reach', harderId: 'bal_single_rdl', equipmentHe: 'כרית או מגבת מקופלת', anim: 'balance', youtubeQuery: 'single leg balance on cushion', ladder: LADDERS.balance }),
  ex({ id: 'bal_single_rdl', pattern: 'balance', level: 'A3', nameHe: 'דדליפט על רגל אחת איטי', cuesHe: ['תנועה איטית', 'שליטה', 'גב ישר'], dose: { sets: 2, reps: [6, 8], perSide: true }, easierId: 'bal_cushion', anim: 'hinge', youtubeQuery: 'slow single leg RDL bodyweight', ladder: LADDERS.balance }),
  ex({ id: 'bal_heel_toe_walk', pattern: 'balance', level: 'B', nameHe: 'הליכת עקב-אגודל', cuesHe: ['קו ישר', '10–20 צעדים', 'מבט קדימה'], dose: { sets: 2, reps: [10, 20] }, anim: 'walk', youtubeQuery: 'heel to toe walk balance' }),
  ex({ id: 'bal_lateral_hop_stick', pattern: 'balance', level: 'A', nameHe: 'קפיצה צידית קטנה ונחיתה', cuesHe: ['רק משלב 3 ורמזור ירוק', 'לנחות ולהחזיק 2 שניות'], dose: { sets: 2, reps: [5, 5], perSide: true }, anim: 'balance', youtubeQuery: 'lateral hop stick landing' }),

  ex({ id: 'wu_march', pattern: 'mobility', nameHe: 'צעידה במקום עם ברכיים גבוהות', cuesHe: ['קצב נוח', 'ידיים עובדות'], dose: { sets: 1, seconds: [60, 60] }, anim: 'walk', youtubeQuery: 'marching in place high knees warmup' }),
  ex({ id: 'wu_leg_swing_fb', pattern: 'mobility', nameHe: 'נדנודי רגל קדימה-אחורה', cuesHe: ['יד על קיר', 'תנועה רגועה'], dose: { sets: 1, reps: [10, 10], perSide: true }, anim: 'mobility', youtubeQuery: 'leg swings forward back warmup' }),
  ex({ id: 'wu_leg_swing_side', pattern: 'mobility', nameHe: 'נדנודי רגל הצידה', cuesHe: ['יד על קיר', 'אגן יציב'], dose: { sets: 1, reps: [10, 10], perSide: true }, anim: 'mobility', youtubeQuery: 'side leg swings warmup' }),
  ex({ id: 'wu_ankle_circles', pattern: 'mobility', nameHe: 'סיבובי קרסול', cuesHe: ['לכל כיוון', 'תנועה מלאה'], dose: { sets: 1, reps: [8, 8], perSide: true }, anim: 'mobility', youtubeQuery: 'ankle circles warmup' }),
  ex({ id: 'wu_hip_circles', pattern: 'mobility', nameHe: 'סיבובי אגן', cuesHe: ['לאט', 'שני הכיוונים'], dose: { sets: 1, reps: [6, 6] }, anim: 'mobility', youtubeQuery: 'hip circles warmup' }),
  ex({ id: 'wu_arm_circles', pattern: 'mobility', nameHe: 'סיבובי ידיים', cuesHe: ['קטן לגדול'], dose: { sets: 1, reps: [10, 10] }, anim: 'mobility', youtubeQuery: 'arm circles warmup' }),
  ex({ id: 'wu_torso_rotation', pattern: 'mobility', nameHe: 'סיבובי גו עליון', cuesHe: ['אגן יציב'], dose: { sets: 1, reps: [8, 8], perSide: true }, anim: 'mobility', youtubeQuery: 'standing torso rotation warmup' }),
  ex({ id: 'wu_lunge_twist', pattern: 'mobility', nameHe: 'צעד קדמי עם סיבוב', cuesHe: ['צעד קדימה', 'יד לרצפה', 'סיבוב ומבט למעלה'], dose: { sets: 1, reps: [4, 4], perSide: true }, anim: 'lunge', youtubeQuery: 'world greatest stretch variation lunge twist' }),
  ex({ id: 'wu_calf_pump', pattern: 'mobility', nameHe: 'עליות שוק קלות', cuesHe: ['להכין את השוק'], dose: { sets: 1, reps: [15, 15] }, anim: 'calf', youtubeQuery: 'easy calf raises warmup' }),
  ex({ id: 'wu_walk_build', pattern: 'mobility', nameHe: 'הליכה מהירה עם האצה הדרגתית', cuesHe: ['2–3 דקות', 'לקראת ריצה'], dose: { sets: 1, seconds: [120, 180] }, anim: 'walk', youtubeQuery: 'brisk walk warmup before run' }),

  ex({ id: 'mob_cat_cow', pattern: 'mobility', nameHe: 'חתול-פרה', cuesHe: ['על שש', 'לכופף וליישר גב בנשימה'], dose: { sets: 1, reps: [8, 10] }, anim: 'mobility', youtubeQuery: 'cat cow stretch' }),
  ex({ id: 'mob_thoracic_rotation', pattern: 'mobility', nameHe: 'פתיחת ספר', cuesHe: ['על שש', 'יד מאחורי הראש', 'לפתוח מרפק לתקרה'], dose: { sets: 1, reps: [6, 6], perSide: true }, anim: 'mobility', youtubeQuery: 'open book thoracic rotation' }),
  ex({ id: 'mob_wall_slides', pattern: 'mobility', nameHe: 'החלקת ידיים על הקיר', cuesHe: ['גב לקיר', 'ידיים ב-W', 'להחליק למעלה בלי לנתק'], dose: { sets: 1, reps: [8, 10] }, equipmentHe: 'קיר', anim: 'mobility', youtubeQuery: 'wall slides exercise' }),
  ex({ id: 'mob_ankle_knee_wall', pattern: 'mobility', nameHe: 'ברך לקיר', cuesHe: ['כף רגל מול קיר', 'להביא ברך לקיר בלי להרים עקב', 'למדוד מרחק'], dose: { sets: 1, reps: [8, 8], perSide: true }, equipmentHe: 'קיר', anim: 'mobility', youtubeQuery: 'knee to wall ankle mobility' }),
  ex({ id: 'mob_hip_90_90', pattern: 'mobility', nameHe: 'ישיבה 90/90', cuesHe: ['ברכיים ב-90°', 'לסובב ברכיים מצד לצד'], dose: { sets: 1, reps: [6, 6], perSide: true }, anim: 'mobility', youtubeQuery: '90 90 hip stretch' }),
  ex({ id: 'mob_deep_squat_hold', pattern: 'mobility', nameHe: 'החזקת סקוואט עמוק עם תמיכה', cuesHe: ['לרדת לעומק נוח', 'עקבים על הרצפה', 'להחזיק במשקוף או שולחן'], dose: { sets: 2, seconds: [20, 30] }, anim: 'squat', youtubeQuery: 'supported deep squat hold' }),
  ex({ id: 'mob_world_greatest', pattern: 'mobility', nameHe: 'המתיחה הגדולה בעולם', cuesHe: ['צעד קדמי', 'מרפק לרצפה', 'סיבוב'], dose: { sets: 1, reps: [3, 3], perSide: true }, anim: 'lunge', youtubeQuery: 'world greatest stretch' }),

  ex({ id: 'st_calf_straight', pattern: 'mobility', nameHe: 'מתיחת שוק לקיר — ברך ישרה', cuesHe: ['עקב על הרצפה', 'ברך ישרה', '20–40 שניות בלי כאב'], dose: { sets: 1, seconds: [20, 40], perSide: true }, anim: 'mobility', youtubeQuery: 'straight knee calf stretch wall' }),
  ex({ id: 'st_calf_bent', pattern: 'mobility', nameHe: 'מתיחת שוק לקיר — ברך כפופה', cuesHe: ['ברך כפופה מעט', 'עקב על הרצפה'], dose: { sets: 1, seconds: [20, 40], perSide: true }, anim: 'mobility', youtubeQuery: 'bent knee soleus stretch wall' }),
  ex({ id: 'st_hamstring_supine', pattern: 'mobility', nameHe: 'מתיחת ירך אחורית בשכיבה', cuesHe: ['עם מגבת', 'ברך כמעט ישרה', 'בלי כאב חד'], dose: { sets: 1, seconds: [20, 40], perSide: true }, equipmentHe: 'מגבת', anim: 'mobility', youtubeQuery: 'supine hamstring stretch towel' }),
  ex({ id: 'st_quad_standing', pattern: 'mobility', nameHe: 'מתיחת ארבע-ראשי בעמידה', cuesHe: ['תמיכה בקיר', 'ברכיים קרובות', 'אגן מעט קדימה'], dose: { sets: 1, seconds: [20, 40], perSide: true }, anim: 'mobility', youtubeQuery: 'standing quad stretch' }),
  ex({ id: 'st_hip_flexor_kneel', pattern: 'mobility', nameHe: 'מתיחת מכופפי ירך בחצי כריעה', cuesHe: ['ברך אחורית על מגבת', 'אגן קדימה', 'גוף זקוף'], dose: { sets: 1, seconds: [20, 40], perSide: true }, anim: 'lunge', youtubeQuery: 'half kneeling hip flexor stretch' }),
  ex({ id: 'st_figure4', pattern: 'mobility', nameHe: 'מתיחת ישבן ספרה 4', cuesHe: ['בשכיבה', 'קרסול על הברך השנייה', 'למשוך בעדינות'], dose: { sets: 1, seconds: [20, 40], perSide: true }, anim: 'mobility', youtubeQuery: 'figure 4 stretch supine' }),
  ex({ id: 'st_adductor_frog', pattern: 'mobility', nameHe: 'מתיחת מפשעה', cuesHe: ['בעמידה או ישיבה', 'בלי כאב חד'], dose: { sets: 1, seconds: [20, 40] }, anim: 'mobility', youtubeQuery: 'adductor frog stretch' }),
  ex({ id: 'st_chest_doorway', pattern: 'mobility', nameHe: 'מתיחת חזה במשקוף', cuesHe: ['אמה על המשקוף', 'צעד קדימה עדין'], dose: { sets: 1, seconds: [20, 40], perSide: true }, anim: 'mobility', youtubeQuery: 'doorway chest stretch' }),
  ex({ id: 'st_lat_wall', pattern: 'mobility', nameHe: 'מתיחת גב רחב על הקיר', cuesHe: ['ידיים על הקיר או שולחן', 'לשבת אחורה עם אגן'], dose: { sets: 1, seconds: [20, 40] }, anim: 'mobility', youtubeQuery: 'lat stretch wall' }),
  ex({ id: 'st_neck_gentle', pattern: 'mobility', nameHe: 'הטיות צוואר עדינות', cuesHe: ['לאט', 'בלי סיבוב חד', 'רלוונטי לקסדת אנדורו'], dose: { sets: 1, seconds: [15, 20], perSide: true }, anim: 'mobility', youtubeQuery: 'gentle neck side stretch' }),
  ex({ id: 'st_child_pose', pattern: 'mobility', nameHe: 'תנוחת הילד', cuesHe: ['ברכיים פתוחות', 'ידיים קדימה', 'נשימה לגב'], dose: { sets: 1, seconds: [20, 40] }, anim: 'mobility', youtubeQuery: 'child pose stretch' }),
]

export const EXERCISE_MAP = Object.fromEntries(EXERCISES.map((e) => [e.id, e])) as Record<string, Exercise>

export const PATTERN_HE: Record<Pattern, string> = {
  push: 'דחיפה',
  shoulder: 'כתפיים',
  pull: 'משיכה',
  grip: 'אחיזה',
  squat: 'רגליים',
  hinge: 'ישבן וציר ירך',
  runner_armor: 'שריון רץ',
  core: 'ליבה',
  balance: 'שיווי משקל',
  mobility: 'גמישות',
}

export const DEFAULT_PROGRESS: Record<string, string> = {
  push: 'push_wall',
  shoulder: 'pike_incline',
  pull: 'pull_prone_ytw',
  squat: 'squat_sit_to_stand',
  hinge: 'hinge_wall',
  calf: 'calf_double',
  tib: 'tib_raise_wall',
  glute_med: 'clamshell',
  core: 'core_plank_knee',
  balance: 'bal_single_support',
}

export function youtubeIdFor(id: string): string {
  const vid = YOUTUBE_IDS[id]
  if (!vid) throw new Error(`Missing YouTube demo for ${id}`)
  return vid
}

export function getExercise(id: string): Exercise {
  const found = EXERCISE_MAP[id]
  if (!found) throw new Error(`Unknown exercise ${id}`)
  return found
}

export function youtubeUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
}
