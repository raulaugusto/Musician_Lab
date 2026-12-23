const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const NATURAL = [0, 2, 4, 5, 7, 9, 11]
const ROOTS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']

/** Escreve as notas de um acorde em terças empilhadas: cada uma usa a letra do seu grau. */
export function spellChord(rootMidi: number, semitones: number[]): string[] {
  const rootLetter = LETTERS.indexOf(ROOTS[rootMidi % 12][0])
  return semitones.map((interval, i) => {
    const letter = (rootLetter + i * 2) % 7
    const diff = ((rootMidi + interval - NATURAL[letter] + 6) % 12 + 12) % 12 - 6
    return LETTERS[letter] + (diff < 0 ? '♭' : '♯').repeat(Math.abs(diff))
  })
}
