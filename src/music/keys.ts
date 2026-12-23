import { pitchClass, spellAbove } from './spelling'

/** Tonalidade maior. `name` define a grafia (F♯ e G♭ soam igual, mas se escrevem diferente). */
export type Key = { name: string; pc: number }

export const MAJOR_KEYS: Key[] = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'F♯', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B']
  .map(name => ({ name, pc: pitchClass(name) }))

export const MAJOR_SCALE = [0, 2, 4, 5, 7, 9, 11]

/** As sete notas da escala, cada uma com sua própria letra. */
export const scaleNotes = (key: Key) => MAJOR_SCALE.map((s, degree) => spellAbove(key.name, degree, key.pc + s))
