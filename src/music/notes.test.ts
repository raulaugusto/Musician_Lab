import { expect, it } from 'vitest'
import { noteName } from './notes'

it('nomeia notas MIDI', () => {
  expect([40, 48, 60, 61].map(noteName)).toEqual(['E2', 'C3', 'C4', 'C♯4'])
})
