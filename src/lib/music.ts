import type { MusicMode } from '../types'
import { unlockAudio } from './audio'

let ctx: AudioContext | null = null
let master: GainNode | null = null
let timer: number | null = null
let step = 0
let current: MusicMode | null = null
let volume = 0.35

function ensure(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext()
    master = ctx.createGain()
    master.gain.value = volume
    master.connect(ctx.destination)
  }
  return ctx
}

function envGain(duration: number, peak: number): GainNode {
  const c = ensure()
  const g = c.createGain()
  g.gain.setValueAtTime(0.0001, c.currentTime)
  g.gain.exponentialRampToValueAtTime(peak, c.currentTime + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration)
  g.connect(master!)
  return g
}

function tone(freq: number, duration: number, type: OscillatorType, peak: number): void {
  const c = ensure()
  const o = c.createOscillator()
  o.type = type
  o.frequency.value = freq
  o.connect(envGain(duration, peak))
  o.start()
  o.stop(c.currentTime + duration + 0.02)
}

function noise(duration: number, peak: number): void {
  const c = ensure()
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * duration), c.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  src.buffer = buffer
  const filter = c.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 4000
  src.connect(filter)
  filter.connect(envGain(duration, peak))
  src.start()
}

function tick(mode: MusicMode): void {
  if (mode === 'run') {
    if (step % 2 === 0) tone(90, 0.12, 'sine', 0.9)
    noise(0.04, 0.18)
    if (step % 4 === 0) tone(180, 0.08, 'triangle', 0.25)
  } else if (mode === 'strength') {
    if (step % 4 === 0) tone(70, 0.16, 'sine', 1)
    if (step % 4 === 2) tone(160, 0.08, 'square', 0.12)
    noise(0.03, step % 2 === 0 ? 0.16 : 0.08)
    if (step % 8 === 0) tone(330, 0.1, 'sawtooth', 0.08)
  } else {
    if (step % 8 === 0) {
      tone(196, 1.8, 'sine', 0.18)
      tone(247, 1.8, 'sine', 0.12)
      tone(294, 1.8, 'triangle', 0.08)
    }
  }
  step += 1
}

export async function startMusic(mode: MusicMode): Promise<void> {
  await unlockAudio()
  const c = ensure()
  if (c.state === 'suspended') await c.resume()
  stopMusic()
  current = mode
  step = 0
  const bpm = mode === 'run' ? 165 : mode === 'strength' ? 124 : 60
  const interval = mode === 'chill' ? 500 : 60000 / bpm / 2
  tick(mode)
  timer = window.setInterval(() => {
    if (current) tick(current)
  }, interval)
}

export function stopMusic(): void {
  if (timer != null) window.clearInterval(timer)
  timer = null
  current = null
}

export function isMusicPlaying(): boolean {
  return timer != null
}

export function setMusicVolume(v: number): void {
  volume = v
  if (master) master.gain.value = v
}

export function getMusicVolume(): number {
  return volume
}

export const SPOTIFY_URL = 'https://open.spotify.com/search/workout%20running'
export const YTMUSIC_URL = 'https://music.youtube.com/search?q=workout+running'
