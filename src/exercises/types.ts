import type { NoteEvent } from '../music/events'

export type Choice<A> = { value: A; label: string; detail: string }
export type Result<A> = { correct: boolean; expected: A; skill: string }

/** Exercício de resposta certa. Não depende de React nem de Tone.js. */
export type Exercise<Settings, Question, Answer> = {
  id: string
  defaultSettings: Settings
  /** Valida configurações salvas; o que for inválido volta ao padrão. */
  parseSettings(saved: unknown): Settings
  generate(settings: Settings, random: () => number): Question
  toAudio(question: Question): NoteEvent[]
  choices(settings: Settings): Choice<Answer>[]
  evaluate(question: Question, answer: Answer): Result<Answer>
  /** Explicação mostrada depois da resposta. */
  describe(question: Question): string
}
