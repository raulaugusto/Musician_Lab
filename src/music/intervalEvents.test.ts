import { expect, it } from 'vitest'
import { intervalEvents } from './intervalEvents'

const base = { root: 52, semitones: 7, mode: 'melodic', direction: 'up' } as const

it('melódico ascendente e descendente', () => {
  expect(intervalEvents(base).map(e => [e.midi, e.at])).toEqual([[52, 0], [59, 0.72]])
  expect(intervalEvents({ ...base, direction: 'down' }).map(e => e.midi)).toEqual([52, 45])
})
it('harmônico toca as duas notas juntas', () => {
  expect(intervalEvents({ ...base, mode: 'harmonic' }).map(e => [e.midi, e.at])).toEqual([[52, 0], [59, 0]])
})
