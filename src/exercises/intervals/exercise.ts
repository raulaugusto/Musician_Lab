import { INTERVALS } from '../../music/intervals'
import { noteName } from '../../music/notes'
import type { Exercise } from '../types'
import { intervalEvents } from './intervalEvents'
import { makeQuestion, type Direction, type Mode, type Question } from './questions'

export type IntervalSettings = { enabled: number[]; mode: Mode; direction: Direction }

const ALL = INTERVALS.map(i => i.semitones)

function parseSettings(saved: unknown): IntervalSettings {
  const value = (saved ?? {}) as Partial<IntervalSettings>
  const enabled = Array.isArray(value.enabled) ? ALL.filter(s => value.enabled!.includes(s)) : []
  return {
    enabled: enabled.length ? enabled : ALL,
    mode: value.mode === 'harmonic' ? 'harmonic' : 'melodic',
    direction: value.direction === 'down' ? 'down' : 'up',
  }
}

export const intervalExercise: Exercise<IntervalSettings, Question, number> = {
  id: 'intervals',
  defaultSettings: parseSettings(null),
  parseSettings,
  generate: ({ enabled, mode, direction }, random) => makeQuestion(enabled, mode, direction, random),
  toAudio: intervalEvents,
  choices: () => INTERVALS.map(i => ({ value: i.semitones, label: i.short, detail: i.name })),
  evaluate: (q, answer) => ({
    correct: answer === q.semitones,
    expected: q.semitones,
    skill: `interval:${q.semitones}:${q.mode}:${q.direction}`,
  }),
  describe: q => {
    const name = INTERVALS.find(i => i.semitones === q.semitones)!.name
    return `O intervalo era ${name}. A distância é de ${q.semitones} semitom(ns). Nota inicial: ${noteName(q.root)}.`
  },
}
