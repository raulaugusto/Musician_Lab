import { useEffect, useRef, useReducer, useState } from 'react'
import { loadInstrument, playNotes, stopAudio, type Timbre } from '../audio/player'
import type { Exercise } from '../exercises/types'
import { addAttempt, countAttempts } from '../storage/attempts'
import { loadPreference, savePreference } from '../storage/preferences'
import { sessionReducer, startSession, type SessionAction, type SessionState } from './session'

/** O timbre vem de fora porque é compartilhado entre os exercícios. */
export function useExerciseSession<S, Q, A>(exercise: Exercise<S, Q, A>, timbre: Timbre, setTimbre: (value: Timbre) => void) {
  const settingsKey = `settings:${exercise.id}`
  const [settings, setSettings] = useState<S>(() => exercise.parseSettings(loadPreference(settingsKey)))
  const [state, dispatch] = useReducer(
    (s: SessionState<Q, A>, a: SessionAction<Q, A>) => sessionReducer(s, a),
    undefined,
    () => startSession<Q, A>(exercise.generate(settings, Math.random)),
  )
  const [loading, setLoading] = useState(false)
  const [audioError, setAudioError] = useState('')

  const [savedCount, setSavedCount] = useState<number | null>(null)
  const [storageError, setStorageError] = useState(false)
  const [sessionId] = useState(() => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`)
  // Dados da questão atual que não afetam a tela.
  const current = useRef({ plays: 0, firstPlayAt: null as number | null, answered: false })

  const refreshCount = () => countAttempts().then(setSavedCount, () => setStorageError(true))
  useEffect(() => { refreshCount() }, [])

  async function withAudio(task: () => Promise<unknown>) {
    setLoading(true)
    setAudioError('')
    try { await task() }
    catch { setAudioError('Não foi possível carregar o áudio. Confira os arquivos em public/samples e tente novamente.') }
    finally { setLoading(false) }
  }

  function next(using: S = settings) {
    stopAudio()
    current.current = { plays: 0, firstPlayAt: null, answered: false }
    dispatch({ type: 'next', question: exercise.generate(using, Math.random) })
  }

  return {
    ...state,
    settings, timbre, loading, audioError, next,
    /** Só sorteia outra questão se o exercício mudou; trocar o timbre mantém a atual. */
    applySettings(updated: S, newTimbre: Timbre) {
      if (newTimbre !== timbre) {
        stopAudio()
        setTimbre(newTimbre)
        savePreference('timbre', newTimbre)
        withAudio(() => loadInstrument(newTimbre))
      }
      if (JSON.stringify(updated) !== JSON.stringify(settings)) {
        setSettings(updated)
        savePreference(settingsKey, updated)
        next(updated)
      }
    },
    resetHistory() {
      dispatch({ type: 'reset' })
      refreshCount()
    },
    savedCount, storageError, refreshCount,
    stop: stopAudio,
    submit(answer: A) {
      if (current.current.answered) return
      current.current.answered = true
      const result = exercise.evaluate(state.question, answer)
      dispatch({ type: 'answer', answer, result })
      const { plays, firstPlayAt } = current.current
      addAttempt({
        answeredAt: new Date().toISOString(), sessionId, exercise: exercise.id,
        skill: result.skill, expected: result.expected, given: answer, correct: result.correct,
        plays, responseMs: firstPlayAt === null ? null : Math.round(performance.now() - firstPlayAt), timbre,
      }).then(() => { setStorageError(false); refreshCount() }, () => setStorageError(true))
    },
    dismissFeedback: () => dispatch({ type: 'dismiss' }),
    replay: () => withAudio(async () => {
      const question = current.current
      await playNotes(exercise.toAudio(state.question), timbre)
      question.plays++
      question.firstPlayAt ??= performance.now()
    }),
  }
}
