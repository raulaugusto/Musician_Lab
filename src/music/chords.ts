export type ChordType = { id: string; name: string; short: string; semitones: number[] }

export const CHORDS: ChordType[] = [
  { id: 'maj', name: 'Maior', short: 'M', semitones: [0, 4, 7] },
  { id: 'min', name: 'Menor', short: 'm', semitones: [0, 3, 7] },
  { id: 'dim', name: 'Diminuta', short: 'dim', semitones: [0, 3, 6] },
  { id: 'aug', name: 'Aumentada', short: 'aum', semitones: [0, 4, 8] },
  { id: 'maj7', name: 'Sétima maior', short: '7M', semitones: [0, 4, 7, 11] },
  { id: 'dom7', name: 'Dominante', short: '7', semitones: [0, 4, 7, 10] },
  { id: 'min7', name: 'Menor com sétima', short: 'm7', semitones: [0, 3, 7, 10] },
  { id: 'm7b5', name: 'Meio-diminuto', short: 'm7(♭5)', semitones: [0, 3, 6, 10] },
  { id: 'dim7', name: 'Diminuto com sétima', short: '°7', semitones: [0, 3, 6, 9] },
]
