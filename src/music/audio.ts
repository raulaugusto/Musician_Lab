import * as Tone from 'tone'

export type Timbre = 'piano' | 'guitar'
let piano: Tone.Synth | null = null
let guitar: Tone.PluckSynth | null = null

async function ensureAudio() {
  await Tone.start()
  if (!piano) {
    piano = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: { attack: 0.008, decay: 0.28, sustain: 0.18, release: 0.8 },
    }).toDestination()
    piano.volume.value = -7
  }
  if (!guitar) {
    guitar = new Tone.PluckSynth({ attackNoise: 0.8, dampening: 4500, resonance: 0.88 }).toDestination()
    guitar.volume.value = -5
  }
}

function playNote(midi: number, time: number, timbre: Timbre) {
  const frequency = Tone.Frequency(midi, 'midi').toFrequency()
  if (timbre === 'guitar' && guitar) guitar.triggerAttack(frequency, time)
  else piano?.triggerAttackRelease(frequency, '8n', time)
}

export async function playInterval(rootMidi: number, semitones: number, mode: 'melodic' | 'harmonic', direction: 'up' | 'down', timbre: Timbre) {
  await ensureAudio()
  const now = Tone.now() + 0.08
  const second = rootMidi + (direction === 'up' ? semitones : -semitones)
  if (mode === 'harmonic') {
    playNote(rootMidi, now, timbre)
    playNote(second, now, timbre)
  } else {
    playNote(rootMidi, now, timbre)
    playNote(second, now + 0.72, timbre)
  }
}
