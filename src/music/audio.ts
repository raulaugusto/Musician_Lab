import * as Tone from 'tone'
import { INSTRUMENTS, type Timbre } from './instruments'
import type { Direction, Mode } from './questions'

export type { Timbre }

const cache: Partial<Record<Timbre, Promise<Tone.ToneAudioBuffers>>> = {}
let latestRequest = 0
let current: Tone.Sampler | null = null

// Baixa e decodifica as amostras uma única vez por timbre.
export function loadInstrument(timbre: Timbre): Promise<Tone.ToneAudioBuffers> {
  return cache[timbre] ??= new Promise<Tone.ToneAudioBuffers>((resolve, reject) => {
    const buffers: Tone.ToneAudioBuffers = new Tone.ToneAudioBuffers({
      urls: Object.fromEntries(INSTRUMENTS[timbre].notes.map(n => [n.replace('s', '#'), `${n}.mp3`])),
      baseUrl: `/samples/${timbre}/`,
      onload: () => resolve(buffers),
      onerror: error => { delete cache[timbre]; reject(error) },
    })
  })
}

// Descarta o sampler atual: isso também cancela notas agendadas que ainda não soaram.
export function stopAudio() {
  latestRequest++
  const old = current
  current = null
  if (!old) return
  old.volume.rampTo(-60, 0.03)
  setTimeout(() => old.dispose(), 50)
}

function createSampler(timbre: Timbre, buffers: Tone.ToneAudioBuffers) {
  const { notes, volume } = INSTRUMENTS[timbre]
  const names = notes.map(n => n.replace('s', '#'))
  return new Tone.Sampler({
    urls: Object.fromEntries(names.map(n => [n, buffers.get(n)])),
    release: 0.4,
    volume,
  }).toDestination()
}

export async function playInterval(rootMidi: number, semitones: number, mode: Mode, direction: Direction, timbre: Timbre) {
  stopAudio()
  const request = latestRequest
  await Tone.start()
  const buffers = await loadInstrument(timbre)
  // Se houve outro clique (ou troca de questão) durante o carregamento, não toca.
  if (request !== latestRequest) return
  const sampler = current = createSampler(timbre, buffers)

  const now = Tone.now() + 0.08
  const second = rootMidi + (direction === 'up' ? semitones : -semitones)
  const note = (midi: number) => Tone.Frequency(midi, 'midi').toNote()
  if (mode === 'harmonic') {
    sampler.triggerAttackRelease([note(rootMidi), note(second)], 1.8, now)
  } else {
    sampler.triggerAttackRelease(note(rootMidi), 0.7, now)
    sampler.triggerAttackRelease(note(second), 1.4, now + 0.72)
  }
}
