import type { NoteEvent } from '../../music/events'
import type { Question } from './questions'

export function intervalEvents({ root, semitones, mode, direction }: Question): NoteEvent[] {
  const second = root + (direction === 'up' ? semitones : -semitones)
  if (mode === 'harmonic') {
    return [{ midi: root, at: 0, duration: 1.8 }, { midi: second, at: 0, duration: 1.8 }]
  }
  return [{ midi: root, at: 0, duration: 0.7 }, { midi: second, at: 0.72, duration: 1.4 }]
}
