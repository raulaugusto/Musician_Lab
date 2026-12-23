import { CHORDS, type ChordType } from './chords'
import { MAJOR_SCALE, scaleNotes, type Key } from './keys'
import { spellChord } from './spelling'

export type Degree = 1 | 2 | 3 | 4 | 5 | 6 | 7

const DIATONIC: Record<Degree, [roman: string, chord: string]> = {
  1: ['I', 'maj'], 2: ['ii', 'min'], 3: ['iii', 'min'], 4: ['IV', 'maj'], 5: ['V', 'maj'], 6: ['vi', 'min'], 7: ['vii°', 'dim'],
}

export type HarmonicChord = { degree: Degree; roman: string; type: ChordType; rootPc: number; notes: string[] }

/** A tríade de um grau em uma tonalidade maior. */
export function chordAt(key: Key, degree: Degree): HarmonicChord {
  const [roman, id] = DIATONIC[degree]
  const type = CHORDS.find(c => c.id === id)!
  const rootPc = (key.pc + MAJOR_SCALE[degree - 1]) % 12
  return { degree, roman, type, rootPc, notes: spellChord(rootPc, type.semitones, scaleNotes(key)[degree - 1]) }
}
