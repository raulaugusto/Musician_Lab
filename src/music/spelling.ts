const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const NATURAL = [0, 2, 4, 5, 7, 9, 11]
const ROOTS = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B']

function write(letter: number, pc: number) {
  const diff = ((pc - NATURAL[letter] + 6) % 12 + 12) % 12 - 6
  return LETTERS[letter] + (diff < 0 ? '♭' : '♯').repeat(Math.abs(diff))
}

/** Altura (0 = dó) de um nome como "B♭" ou "F♯♯". */
export function pitchClass(name: string) {
  const accidentals = [...name.slice(1)].reduce((sum, c) => sum + (c === '♯' ? 1 : -1), 0)
  return (NATURAL[LETTERS.indexOf(name[0])] + accidentals + 12) % 12
}

/** Nota `steps` letras acima de `name`, soando na altura `pc`. */
export function spellAbove(name: string, steps: number, pc: number) {
  return write((LETTERS.indexOf(name[0]) + steps) % 7, pc % 12)
}

/** Escreve as notas de um acorde em terças empilhadas: cada uma usa a letra do seu grau. */
export function spellChord(rootMidi: number, semitones: number[], rootName = ROOTS[rootMidi % 12]): string[] {
  const root = pitchClass(rootName)
  return semitones.map((interval, i) => spellAbove(rootName, i * 2, root + interval))
}
