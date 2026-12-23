import type { Result } from '../exercises/types'

export type Stats = { correct: number; total: number; streak: number }
export type SessionState<Q, A> = {
  question: Q
  answer: A | null
  result: Result<A> | null
  showFeedback: boolean
  stats: Stats
}
export type SessionAction<Q, A> =
  | { type: 'next'; question: Q }
  | { type: 'answer'; answer: A; result: Result<A> }
  | { type: 'dismiss' }
  | { type: 'reset' }

export function startSession<Q, A>(question: Q): SessionState<Q, A> {
  return { question, answer: null, result: null, showFeedback: false, stats: { correct: 0, total: 0, streak: 0 } }
}

export function sessionReducer<Q, A>(state: SessionState<Q, A>, action: SessionAction<Q, A>): SessionState<Q, A> {
  if (action.type === 'next') return { ...startSession<Q, A>(action.question), stats: state.stats }
  if (action.type === 'dismiss') return { ...state, showFeedback: false }
  if (action.type === 'reset') return { ...state, stats: startSession(state.question).stats }
  // Só a primeira resposta de cada questão conta.
  if (state.result) return state
  const { correct } = action.result
  const { stats } = state
  return {
    ...state,
    answer: action.answer,
    result: action.result,
    showFeedback: true,
    stats: {
      correct: stats.correct + (correct ? 1 : 0),
      total: stats.total + 1,
      streak: correct ? stats.streak + 1 : 0,
    },
  }
}
