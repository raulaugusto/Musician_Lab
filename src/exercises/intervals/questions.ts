export type Mode = 'melodic' | 'harmonic'
export type Direction = 'up' | 'down'
export type Question = { semitones: number; root: number; mode: Mode; direction: Direction }

const LOWEST_MIDI = 40 // E2, a nota mais grave da guitarra em afinação padrão

export function makeQuestion(enabled: number[], mode: Mode, direction: Direction, random: () => number = Math.random): Question {
  const choices = enabled.length ? enabled : [3, 4, 7]
  const semitones = choices[Math.floor(random() * choices.length)]
  const actual = mode === 'harmonic' ? 'up' : direction
  // Nota inicial entre C3 e C4, sem deixar a segunda descer abaixo de E2.
  const min = actual === 'down' ? Math.max(48, LOWEST_MIDI + semitones) : 48
  const root = min + Math.floor(random() * (60 - min + 1))
  return { semitones, root, mode, direction: actual }
}
