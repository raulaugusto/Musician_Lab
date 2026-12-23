import { expect, it } from 'vitest'
import { spellChord } from '../../music/spelling'
import { chordExercise as ex } from './exercise'

it('escreve as notas pelo grau do acorde', () => {
  expect(spellChord(48, [0, 3, 7])).toEqual(['C', 'E♭', 'G'])
  expect(spellChord(56, [0, 4, 7])).toEqual(['A♭', 'C', 'E♭'])
  expect(spellChord(48, [0, 3, 6, 9])).toEqual(['C', 'E♭', 'G♭', 'B♭♭'])
  expect(spellChord(59, [0, 4, 8])).toEqual(['B', 'D♯', 'F♯♯'])
})
it('cabe na faixa das amostras', () => {
  for (const c of ex.defaultSettings.enabled) for (const r of [0, 0.999]) {
    const events = ex.toAudio(ex.generate({ enabled: [c], style: 'block' }, () => r))
    for (const e of events) { expect(e.midi).toBeGreaterThanOrEqual(48); expect(e.midi).toBeLessThanOrEqual(70) }
  }
})
it('valida configurações salvas', () => {
  expect(ex.parseSettings({ enabled: ['x'], style: 1 })).toEqual(ex.defaultSettings)
})
