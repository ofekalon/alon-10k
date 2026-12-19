import { useRef } from 'react'
import { exportState, importState } from '../lib/storage'
import type { AppState, Track } from '../types'

interface Props {
  state: AppState
  onChange: (next: AppState) => void
  onBack: () => void
}

export function SettingsScreen({ state, onChange, onBack }: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const p = state.profile

  function patch(partial: Partial<typeof p>) {
    onChange({ ...state, profile: { ...p, ...partial } })
  }

  return (
    <div className="stack screen-enter">
      <button className="btn btn-ghost" onClick={onBack}>חזרה</button>
      <section className="hero">
        <div className="kicker">פרופיל</div>
        <h1>{p.name}</h1>
        <p>{p.age} · {p.heightCm} ס״מ · {p.weightKg} ק״ג · {p.activityHe}</p>
        <p>{p.injuriesHe} · {p.hobbyHe}</p>
      </section>
      <div className="card stack">
        <strong>מסלול שבועי</strong>
        <div className="chips">
          {([3, 4, 5] as Track[]).map((t) => (
            <button key={t} className={`chip ${p.track === t ? 'on' : ''}`} onClick={() => patch({ track: t })}>
              {t} ימים
            </button>
          ))}
        </div>
        <label>
          תאריך התחלה
          <input className="search" type="date" value={p.startDate} onChange={(e) => patch({ startDate: e.target.value })} />
        </label>
        <label>
          תאריך יעד
          <input className="search" type="date" value={p.goalDate} onChange={(e) => patch({ goalDate: e.target.value })} />
        </label>
        <label>
          עוגן הרגל
          <input className="search" value={p.anchorHe} onChange={(e) => patch({ anchorHe: e.target.value })} />
        </label>
      </div>
      <Toggle label="צלילים" on={p.sound} onClick={() => patch({ sound: !p.sound })} />
      <Toggle label="מאמן קולי בעברית" on={p.voice} onClick={() => patch({ voice: !p.voice })} />
      <Toggle label="רטט" on={p.vibrate} onClick={() => patch({ vibrate: !p.vibrate })} />
      <Toggle label="מוזיקה מובנית" on={p.music} onClick={() => patch({ music: !p.music })} />
      <Toggle label="מצב כהה" on={p.dark} onClick={() => patch({ dark: !p.dark })} />
      <button className="btn btn-sky" onClick={() => exportState(state)}>ייצוא גיבוי JSON</button>
      <button className="btn btn-ghost" onClick={() => fileRef.current?.click()}>ייבוא גיבוי</button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (!file) return
          void importState(file).then(onChange).catch(() => alert('קובץ לא תקין'))
        }}
      />
      <button
        className="btn btn-danger"
        onClick={() => {
          if (confirm('לאפס את כל הנתונים במכשיר?')) {
            localStorage.removeItem('alon-10k-v1')
            location.reload()
          }
        }}
      >
        איפוס נתונים
      </button>
    </div>
  )
}

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button className="toggle" onClick={onClick}>
      <span>{label}</span>
      <span className={`switch ${on ? 'on' : ''}`}><i /></span>
    </button>
  )
}
