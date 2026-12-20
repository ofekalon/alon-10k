import type { ScreenId } from '../types'

const TABS: { id: ScreenId; he: string; icon: string }[] = [
  { id: 'today', he: 'היום', icon: '◉' },
  { id: 'plan', he: 'תכנית', icon: '▦' },
  { id: 'library', he: 'תרגילים', icon: '☰' },
  { id: 'progress', he: 'התקדמות', icon: '▲' },
]

interface Props {
  current: ScreenId
  onGo: (id: ScreenId) => void
}

export function BottomNav({ current, onGo }: Props) {
  const active =
    current === 'week'
      ? 'plan'
      : current === 'exercise'
        ? 'library'
        : current === 'settings' || current === 'safety' || current === 'tests' || current === 'comeback'
          ? 'progress'
          : current
  return (
    <nav className="nav">
      {TABS.map((t) => (
        <button key={t.id} className={active === t.id ? 'active' : ''} onClick={() => onGo(t.id)}>
          <span className="nav-icon">{t.icon}</span>
          {t.he}
        </button>
      ))}
    </nav>
  )
}
