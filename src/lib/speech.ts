import { beep, phaseBeep } from './audio'

let hebrewVoice: SpeechSynthesisVoice | null | undefined

function pickVoice(): SpeechSynthesisVoice | null {
  if (hebrewVoice !== undefined) return hebrewVoice
  const voices = window.speechSynthesis?.getVoices?.() ?? []
  hebrewVoice = voices.find((v) => v.lang.toLowerCase().startsWith('he')) ?? null
  return hebrewVoice
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    hebrewVoice = undefined
    pickVoice()
  }
}

export function speakHe(text: string, enabled: boolean): void {
  if (!enabled) return
  const voice = pickVoice()
  if (!window.speechSynthesis || !voice) {
    if (text.includes('רוץ') || text.includes('לרוץ')) phaseBeep('run')
    else if (text.includes('הליכה') || text.includes('ללכת')) phaseBeep('walk')
    else if (text.includes('סיימת')) phaseBeep('end')
    else beep()
    return
  }
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'he-IL'
  u.voice = voice
  u.rate = 1
  window.speechSynthesis.speak(u)
}

export function phaseSpeech(type: string): string {
  if (type === 'run' || type === 'stride' || type === 'tempo') return 'מתחילים לרוץ!'
  if (type === 'walk' || type === 'walk_fast' || type === 'cooldown') return 'עוברים להליכה'
  if (type === 'warmup') return 'מתחילים בחימום'
  return 'ממשיכים'
}
