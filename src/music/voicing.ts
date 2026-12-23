import type { NoteEvent } from './events'
import type { HarmonicChord } from './harmony'

const BASS = { min: 40, max: 52 } // E2 a E3
const UPPER = { min: 55, max: 72, center: 63 } // G3 a C5

const range = (min: number, max: number) => Array.from({ length: max - min + 1 }, (_, i) => min + i)
const nearest = (options: number[][], target: number[]) => {
  const cost = (v: number[]) => v.reduce((sum, n, i) => sum + Math.abs(n - target[i]), 0)
  return options.reduce((best, v) => cost(v) < cost(best) ? v : best)
}

/** Posições cerradas das três vozes superiores dentro do registro. */
function closePositions(pcs: number[]) {
  return range(UPPER.min, UPPER.max).filter(low => pcs.includes(low % 12)).flatMap(low => {
    const voices = pcs.map(pc => low + (pc - low % 12 + 12) % 12).sort((a, b) => a - b)
    return voices[2] <= UPPER.max ? [voices] : []
  })
}

/** Cada acorde vira [baixo, voz, voz, voz]: baixo na fundamental e o menor movimento possível. */
export function voiceProgression(chords: HarmonicChord[]): number[][] {
  let bass = [45]
  let upper = [UPPER.center - 4, UPPER.center, UPPER.center + 4]
  return chords.map(({ rootPc, type }) => {
    // Em tétrades o baixo já tem a fundamental; as vozes levam as outras três notas.
    const tones = type.semitones.length > 3 ? type.semitones.slice(1) : type.semitones
    bass = nearest(range(BASS.min, BASS.max).filter(n => n % 12 === rootPc).map(n => [n]), bass)
    upper = nearest(closePositions(tones.map(s => (rootPc + s) % 12)), upper)
    return [...bass, ...upper]
  })
}

export function progressionEvents(voicings: number[][], seconds = 1.2): NoteEvent[] {
  return voicings.flatMap((notes, i) => notes.map(midi => ({ midi, at: i * seconds, duration: seconds * 0.95 })))
}
