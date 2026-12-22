export type Interval = { semitones: number; name: string; short: string }

export const INTERVALS: Interval[] = [
  { semitones: 1, name: 'Segunda menor', short: '2ª m' },
  { semitones: 2, name: 'Segunda maior', short: '2ª M' },
  { semitones: 3, name: 'Terça menor', short: '3ª m' },
  { semitones: 4, name: 'Terça maior', short: '3ª M' },
  { semitones: 5, name: 'Quarta justa', short: '4ª J' },
  { semitones: 6, name: 'Trítono', short: '4ª aug.' },
  { semitones: 7, name: 'Quinta justa', short: '5ª J' },
  { semitones: 8, name: 'Sexta menor', short: '6ª m' },
  { semitones: 9, name: 'Sexta maior', short: '6ª M' },
  { semitones: 10, name: 'Sétima menor', short: '7ª m' },
  { semitones: 11, name: 'Sétima maior', short: '7ª M' },
  { semitones: 12, name: 'Oitava justa', short: '8ª J' },
]
