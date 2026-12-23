import type { Attempt } from '../storage/attempts'

export type Score = { key: string; correct: number; total: number }

export function scoreBy(attempts: Attempt[], keyOf: (a: Attempt) => string): Score[] {
  const scores = new Map<string, Score>()
  for (const a of attempts) {
    const key = keyOf(a)
    const score = scores.get(key) ?? { key, correct: 0, total: 0 }
    score.total++
    if (a.correct) score.correct++
    scores.set(key, score)
  }
  return [...scores.values()]
}

/** Segunda-feira (horário local) da semana da data, como AAAA-MM-DD. */
export function weekOf(iso: string) {
  const d = new Date(iso)
  d.setDate(d.getDate() - (d.getDay() + 6) % 7)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-')
}

export function confusions(attempts: Attempt[], limit = 5) {
  return scoreBy(attempts.filter(a => !a.correct), a => `${a.expected}>${a.given}`)
    .sort((a, b) => b.total - a.total).slice(0, limit)
    .map(({ key, total }) => { const [expected, given] = key.split('>').map(Number); return { expected, given, total } })
}
