import { useEffect, useState } from 'react'
import { getMusicVolume, isMusicPlaying, setMusicVolume, SPOTIFY_URL, startMusic, stopMusic, YTMUSIC_URL } from '../lib/music'
import type { MusicMode } from '../types'

const MODES: { id: MusicMode; he: string }[] = [
  { id: 'run', he: 'קצב ריצה' },
  { id: 'strength', he: 'קצב כוח' },
  { id: 'chill', he: 'שחרור וגמישות' },
]

interface Props {
  defaultMode: MusicMode
  collapsed?: boolean
}

export function MusicBar({ defaultMode, collapsed = true }: Props) {
  const [open, setOpen] = useState(!collapsed)
  const [mode, setMode] = useState<MusicMode>(defaultMode)
  const [playing, setPlaying] = useState(false)
  const [vol, setVol] = useState(getMusicVolume())

  useEffect(() => () => stopMusic(), [])

  async function toggle() {
    if (playing) {
      stopMusic()
      setPlaying(false)
      return
    }
    await startMusic(mode)
    setPlaying(true)
  }

  async function changeMode(next: MusicMode) {
    setMode(next)
    if (playing || isMusicPlaying()) {
      await startMusic(next)
      setPlaying(true)
    }
  }

  return (
    <div className={`music-bar ${open ? 'open' : ''}`}>
      <button className="music-toggle" onClick={() => setOpen((v) => !v)}>
        <span>♪ קצב ומוזיקה</span>
        <span>{open ? 'סגור' : 'פתח'}</span>
      </button>
      {open ? (
        <>
          <div className="row" style={{ justifyContent: 'space-between', marginTop: 8 }}>
            <div className="chips">
              {MODES.map((m) => (
                <button key={m.id} className={`chip ${mode === m.id ? 'on' : ''}`} onClick={() => void changeMode(m.id)}>
                  {m.he}
                </button>
              ))}
            </div>
            <button className="btn btn-ghost" style={{ width: 'auto', minHeight: 44 }} onClick={() => void toggle()}>
              {playing ? 'השהה' : 'נגן'}
            </button>
          </div>
          <label className="small muted" style={{ display: 'block', marginTop: 8 }}>
            עוצמה
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={vol}
              onChange={(e) => {
                const v = Number(e.target.value)
                setVol(v)
                setMusicVolume(v)
              }}
            />
          </label>
          <div className="wrap" style={{ marginTop: 8 }}>
            <a className="chip" href={SPOTIFY_URL} target="_blank" rel="noreferrer">Spotify</a>
            <a className="chip" href={YTMUSIC_URL} target="_blank" rel="noreferrer">YouTube Music</a>
          </div>
        </>
      ) : null}
    </div>
  )
}
