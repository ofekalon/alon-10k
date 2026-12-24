import { formGuide } from '../data/form'
import { getExercise } from '../data/exercises'
import type { Exercise } from '../types'

interface Props {
  exercise: Exercise
  onSwapLevel?: (fromId: string, toId: string) => void
}

export function FormGuide({ exercise, onSwapLevel }: Props) {
  const guide = formGuide(exercise)
  return (
    <div className="form-guide">
      <div className="wrap">
        {guide.musclesHe.map((m) => (
          <span key={m} className="chip muscle">{m}</span>
        ))}
      </div>
      <ol className="steps">
        <li><strong>עמדת מוצא</strong><span>{guide.startHe}</span></li>
        <li><strong>ביצוע</strong><span>{guide.performHe}</span></li>
        <li><strong>דגש חשוב</strong><span>{guide.focusHe}</span></li>
      </ol>
      <div className="breath">{guide.breathHe}</div>
      {exercise.safetyHe ? <div className="banner warn">{exercise.safetyHe}</div> : null}
      {(exercise.easierId || exercise.harderId) && onSwapLevel ? (
        <div className="level-toggle">
          <button
            className="btn btn-ghost"
            disabled={!exercise.easierId}
            onClick={() => exercise.easierId && onSwapLevel(exercise.id, exercise.easierId)}
          >
            קל יותר
          </button>
          <button
            className="btn btn-ghost"
            disabled={!exercise.harderId}
            onClick={() => exercise.harderId && onSwapLevel(exercise.id, exercise.harderId)}
          >
            קשה יותר
          </button>
        </div>
      ) : null}
      {exercise.ladder ? (
        <div className="wrap">
          {exercise.ladder.map((id) => (
            <button
              key={id}
              className={`chip ${id === exercise.id ? 'on' : ''}`}
              onClick={() => onSwapLevel?.(exercise.id, id)}
            >
              {getExercise(id).level ?? getExercise(id).nameHe}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
