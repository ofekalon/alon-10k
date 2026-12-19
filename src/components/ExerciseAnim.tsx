import type { AnimKind } from '../types'

interface Props {
  kind: AnimKind
  large?: boolean
}

export function ExerciseAnim({ kind, large }: Props) {
  return (
    <div className={`anim-box ${large ? 'lg' : ''} anim-${kind}`} aria-hidden="true">
      <svg className="fig" viewBox="0 0 80 80">
        {kind === 'run' || kind === 'walk' ? <Runner /> : null}
        {kind === 'push' ? <Push /> : null}
        {kind === 'pull' ? <Pull /> : null}
        {kind === 'squat' ? <Squat /> : null}
        {kind === 'lunge' ? <Lunge /> : null}
        {kind === 'hinge' ? <Hinge /> : null}
        {kind === 'calf' ? <Calf /> : null}
        {kind === 'core' ? <Core /> : null}
        {kind === 'balance' ? <Balance /> : null}
        {kind === 'mobility' ? <Mobility /> : null}
      </svg>
    </div>
  )
}

function Runner() {
  return (
    <g className="torso">
      <circle className="head" cx="42" cy="14" r="6" />
      <path className="bone" d="M40 22 L36 40" />
      <path className="bone armL" d="M38 26 L24 34" />
      <path className="bone armR" d="M38 26 L52 32" />
      <path className="bone legL" d="M36 40 L24 62" />
      <path className="bone legR" d="M36 40 L52 60" />
    </g>
  )
}

function Push() {
  return (
    <g className="torso">
      <path className="bone" d="M62 10 L62 70" />
      <circle className="head" cx="34" cy="16" r="6" />
      <path className="bone" d="M36 22 L42 46" />
      <path className="bone" d="M38 28 L58 30" />
      <path className="bone" d="M40 46 L32 68" />
      <path className="bone" d="M40 46 L50 68" />
    </g>
  )
}

function Pull() {
  return (
    <g>
      <circle className="head" cx="22" cy="28" r="5" />
      <path className="bone" d="M28 32 L58 40" />
      <path className="bone arm" d="M34 34 L34 54" />
      <path className="bone" d="M56 40 L64 58" />
      <path className="bone" d="M18 58 L66 58" />
    </g>
  )
}

function Squat() {
  return (
    <g className="torso">
      <circle className="head" cx="40" cy="12" r="6" />
      <path className="bone" d="M40 18 L40 38" />
      <path className="bone" d="M40 24 L26 32" />
      <path className="bone" d="M40 24 L54 32" />
      <path className="bone" d="M40 38 L28 62" />
      <path className="bone" d="M40 38 L52 62" />
    </g>
  )
}

function Lunge() {
  return (
    <g className="torso">
      <circle className="head" cx="38" cy="12" r="6" />
      <path className="bone" d="M38 18 L40 38" />
      <path className="bone" d="M40 38 L24 62" />
      <path className="bone" d="M40 38 L58 50 L62 64" />
      <path className="bone" d="M38 24 L24 30" />
      <path className="bone" d="M38 24 L54 28" />
    </g>
  )
}

function Hinge() {
  return (
    <g className="torso">
      <circle className="head" cx="28" cy="28" r="5" />
      <path className="bone" d="M34 32 L52 40" />
      <path className="bone" d="M52 40 L50 64" />
      <path className="bone" d="M52 40 L64 64" />
      <path className="bone" d="M40 36 L34 50" />
    </g>
  )
}

function Calf() {
  return (
    <g className="torso">
      <circle className="head" cx="40" cy="12" r="6" />
      <path className="bone" d="M40 18 L40 42" />
      <path className="bone" d="M40 24 L28 34" />
      <path className="bone" d="M40 24 L52 34" />
      <path className="bone" d="M40 42 L34 64" />
      <path className="bone" d="M40 42 L48 64" />
    </g>
  )
}

function Core() {
  return (
    <g>
      <circle className="head" cx="18" cy="40" r="5" />
      <path className="bone" d="M24 42 L58 42" />
      <path className="bone arm" d="M30 42 L30 58" />
      <path className="bone" d="M56 42 L64 58" />
      <path className="bone" d="M16 60 L68 60" />
    </g>
  )
}

function Balance() {
  return (
    <g className="torso">
      <circle className="head" cx="40" cy="12" r="6" />
      <path className="bone" d="M40 18 L40 44" />
      <path className="bone" d="M40 24 L24 20" />
      <path className="bone" d="M40 24 L56 20" />
      <path className="bone" d="M40 44 L40 66" />
      <path className="bone" d="M40 44 L54 36" />
    </g>
  )
}

function Mobility() {
  return (
    <g className="torso">
      <circle className="head" cx="40" cy="16" r="6" />
      <path className="bone" d="M40 22 L40 44" />
      <path className="bone" d="M40 28 L22 40" />
      <path className="bone" d="M40 28 L58 18" />
      <path className="bone" d="M40 44 L30 66" />
      <path className="bone" d="M40 44 L54 66" />
    </g>
  )
}
