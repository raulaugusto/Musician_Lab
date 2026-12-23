import { CHORDS } from '../../music/chords'
import { spellChord } from '../../music/spelling'
import type { Exercise } from '../types'

export type ChordStyle = 'block' | 'arpeggio'
export type ChordSettings = { enabled: string[]; style: ChordStyle }
export type ChordQuestion = { chord: string; root: number; style: ChordStyle }

const ALL = CHORDS.map(c => c.id)
const find = (id: string) => CHORDS.find(c => c.id === id)!

function parseSettings(saved: unknown): ChordSettings {
  const value = (saved ?? {}) as Partial<ChordSettings>
  const enabled = Array.isArray(value.enabled) ? ALL.filter(id => value.enabled!.includes(id)) : []
  return { enabled: enabled.length ? enabled : ALL, style: value.style === 'arpeggio' ? 'arpeggio' : 'block' }
}

export const chordExercise: Exercise<ChordSettings, ChordQuestion, string> = {
  id: 'chords',
  defaultSettings: parseSettings(null),
  parseSettings,
  generate: ({ enabled, style }, random) => ({
    chord: enabled[Math.floor(random() * enabled.length)],
    root: 48 + Math.floor(random() * 12), // fundamental entre C3 e B3
    style,
  }),
  toAudio: ({ chord, root, style }) => find(chord).semitones.map((s, i, all) => {
    const at = style === 'arpeggio' ? i * 0.4 : 0
    return { midi: root + s, at, duration: style === 'arpeggio' ? all.length * 0.4 + 0.8 - at : 2 }
  }),
  choices: () => CHORDS.map(c => ({ value: c.id, label: c.short, detail: c.name })),
  evaluate: (q, answer) => ({ correct: answer === q.chord, expected: q.chord, skill: `chord:${q.chord}:${q.style}` }),
  describe: ({ chord, root }) => {
    const { name, semitones } = find(chord)
    const notes = spellChord(root, semitones)
    return `Era ${name}, com fundamental em ${notes[0]}. Notas: ${notes.join(' – ')}.`
  },
}
