import type { LucideIcon } from 'lucide-react'
import { useEffect, type ComponentType, type ReactNode } from 'react'
import type { Timbre } from '../../audio/player'
import type { Exercise } from '../../exercises/types'
import { useExerciseSession } from '../../session/useExerciseSession'
import type { Attempt } from '../../storage/attempts'
import ExerciseCard from '../ExerciseCard'
import SessionStats from '../SessionStats'
import SettingsPanel from '../SettingsPanel'

export type ModuleProps = {
  active: boolean
  timbre: Timbre
  setTimbre: (value: Timbre) => void
  saveAttempt: (attempt: Attempt) => void
  showSettings: boolean
  closeSettings: () => void
  resetSignal: number // muda quando o histórico é apagado
}

export type TrainingModule = { id: string; title: string; icon: LucideIcon; Component: ComponentType<ModuleProps> }

type Definition<V, S extends { enabled: V[] }, Q, A> = {
  exercise: Exercise<S, Q, A>
  title: string
  icon: TrainingModule['icon']
  text: (settings: S) => { kind: string; title: string; description: string; listen: string }
  noun: string
  items: { value: V; label: string }[]
  options: (draft: S, change: (patch: Partial<S>) => void) => ReactNode
}

/** Liga um exercício à sessão, ao cartão e ao painel de configurações. */
export function defineModule<V, S extends { enabled: V[] }, Q, A extends string | number>(definition: Definition<V, S, Q, A>): TrainingModule {
  const { exercise, title, icon, text, noun, items, options } = definition

  // Fica sempre montado, para a sessão sobreviver à troca de tela.
  function Component({ active, timbre, setTimbre, saveAttempt, showSettings, closeSettings, resetSignal }: ModuleProps) {
    const session = useExerciseSession(exercise, timbre, setTimbre, saveAttempt)
    useEffect(() => { if (resetSignal) session.resetStats() }, [resetSignal])
    if (!active) return null
    return <>
      <SessionStats stats={session.stats}/>
      {showSettings && <SettingsPanel settings={session.settings} defaults={exercise.defaultSettings} noun={noun} items={items} options={options} timbre={timbre} onClose={closeSettings} onApply={(s, t) => { session.applySettings(s, t); closeSettings() }}/>}
      <ExerciseCard exercise={exercise} session={session} text={text(session.settings)}/>
    </>
  }

  return { id: exercise.id, title, icon, Component }
}
