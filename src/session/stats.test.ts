import { expect, it } from 'vitest'
import type { Attempt } from '../storage/attempts'
import { newAttempts, parseBackup, toBackup } from '../storage/backup'
import { confusions, scoreBy, weekOf } from './stats'

const make = (given: number, answeredAt = '2026-12-23T12:00:00.000Z'): Attempt => ({
  id: 1, answeredAt, sessionId: 's', exercise: 'intervals', skill: 'interval:7:melodic:up',
  expected: 7, given, correct: given === 7, plays: 1, responseMs: null, timbre: 'piano',
})

it('soma acertos e lista confusões', () => {
  const list = [make(7), make(5), make(5)]
  expect(scoreBy(list, a => String(a.expected))).toEqual([{ key: '7', correct: 1, total: 3 }])
  expect(confusions(list)).toEqual([{ expected: '7', given: '5', total: 2 }])
})
it('agrupa a semana a partir de segunda-feira', () => {
  expect(weekOf('2026-12-23T12:00:00')).toBe('2026-12-21')
  expect(weekOf('2026-12-27T12:00:00')).toBe('2026-12-21')
})
it('exporta, importa e não duplica', () => {
  const list = parseBackup(toBackup([make(7)]))
  expect(newAttempts([make(7)], list)).toEqual([])
  expect(newAttempts([], [...list, ...list])).toHaveLength(1)
  expect(() => parseBackup('{"attempts":[]}')).toThrow()
})
