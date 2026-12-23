import { expect, it } from 'vitest'
import { intervalExercise as ex } from '../exercises/intervals/exercise'
import { sessionReducer, startSession } from './session'

const question = ex.generate({ enabled: [7], mode: 'melodic', direction: 'up' }, () => 0)
const answer = (value: number) => ({ type: 'answer' as const, answer: value, result: ex.evaluate(question, value) })

it('conta só a primeira resposta e mantém as estatísticas na próxima questão', () => {
  let s = sessionReducer(startSession<typeof question, number>(question), answer(7))
  s = sessionReducer(s, answer(3))
  expect(s.stats).toEqual({ correct: 1, total: 1, streak: 1 })
  s = sessionReducer(s, { type: 'next', question })
  expect([s.answer, s.result, s.showFeedback]).toEqual([null, null, false])
  s = sessionReducer(s, answer(3))
  expect(s.stats).toEqual({ correct: 1, total: 2, streak: 0 })
})
it('zera as estatísticas sem trocar a questão', () => {
  const s = sessionReducer(sessionReducer(startSession<typeof question, number>(question), answer(7)), { type: 'reset' })
  expect(s.stats).toEqual({ correct: 0, total: 0, streak: 0 })
  expect(s.question).toBe(question)
})
it('identifica a habilidade treinada', () => {
  expect(ex.evaluate(question, 7).skill).toBe('interval:7:melodic:up')
})
