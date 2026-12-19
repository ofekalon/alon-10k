let ctx: AudioContext | null = null

function audio(): AudioContext {
  if (!ctx) ctx = new AudioContext()
  return ctx
}

export async function unlockAudio(): Promise<void> {
  const c = audio()
  if (c.state === 'suspended') await c.resume()
}

export function beep(freq = 880, dur = 0.12, gain = 0.08): void {
  try {
    const c = audio()
    const o = c.createOscillator()
    const g = c.createGain()
    o.type = 'sine'
    o.frequency.value = freq
    g.gain.value = gain
    o.connect(g)
    g.connect(c.destination)
    o.start()
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur)
    o.stop(c.currentTime + dur)
  } catch {
    /* ignore */
  }
}

export function phaseBeep(kind: 'run' | 'walk' | 'end' | 'tick'): void {
  if (kind === 'run') {
    beep(740, 0.1)
    setTimeout(() => beep(980, 0.14), 120)
  } else if (kind === 'walk') {
    beep(520, 0.16)
  } else if (kind === 'end') {
    beep(660, 0.12)
    setTimeout(() => beep(880, 0.12), 140)
    setTimeout(() => beep(1174, 0.2), 280)
  } else {
    beep(1200, 0.05, 0.05)
  }
}

export function vibrate(pattern: number | number[]): void {
  try {
    navigator.vibrate?.(pattern)
  } catch {
    /* ignore */
  }
}

export async function keepAwake(): Promise<WakeLockSentinel | null> {
  try {
    return (await navigator.wakeLock?.request('screen')) ?? null
  } catch {
    return null
  }
}
