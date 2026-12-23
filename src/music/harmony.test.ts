import { expect, it } from 'vitest'
import { chordAt, type Degree } from './harmony'
import { MAJOR_KEYS, scaleNotes } from './keys'
import { progressionEvents, voiceProgression } from './voicing'

const DEGREES: Degree[] = [1, 2, 3, 4, 5, 6, 7]
const key = (name: string) => MAJOR_KEYS.find(k => k.name === name)!

it('escreve as escalas conforme a tonalidade', () => {
  expect(scaleNotes(key('F♯'))).toEqual(['F♯', 'G♯', 'A♯', 'B', 'C♯', 'D♯', 'E♯'])
  expect(scaleNotes(key('G♭'))).toEqual(['G♭', 'A♭', 'B♭', 'C♭', 'D♭', 'E♭', 'F'])
})
it('os acordes de todos os graus usam só notas da escala', () => {
  for (const k of MAJOR_KEYS) for (const d of DEGREES) {
    for (const note of chordAt(k, d).notes) expect(scaleNotes(k)).toContain(note)
  }
  expect(chordAt(key('E♭'), 2)).toMatchObject({ roman: 'ii', notes: ['F', 'A♭', 'C'] })
})
it('voicing: registro, baixo na fundamental, notas completas e vozes próximas', () => {
  for (const k of MAJOR_KEYS) for (const a of DEGREES) for (const b of DEGREES) {
    const chords = [chordAt(k, a), chordAt(k, b)]
    const voicings = voiceProgression(chords)
    voicings.forEach(([bass, ...upper], i) => {
      expect(bass).toBeGreaterThanOrEqual(40)
      expect(bass).toBeLessThanOrEqual(52)
      expect(bass % 12).toBe(chords[i].rootPc)
      for (const n of upper) { expect(n).toBeGreaterThanOrEqual(55); expect(n).toBeLessThanOrEqual(72) }
      expect(new Set(upper.map(n => n % 12))).toEqual(new Set(chords[i].type.semitones.map(s => (chords[i].rootPc + s) % 12)))
    })
    const movement = voicings[0].slice(1).reduce((sum, n, i) => sum + Math.abs(n - voicings[1][i + 1]), 0)
    expect(movement).toBeLessThanOrEqual(9)
  }
})
it('gera os eventos em sequência', () => {
  const events = progressionEvents(voiceProgression([chordAt(key('C'), 1), chordAt(key('C'), 5)]))
  expect(events).toHaveLength(8)
  expect(events[4].at).toBe(1.2)
})
