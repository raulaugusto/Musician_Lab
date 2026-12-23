import type { Attempt } from './attempts'

export function toBackup(attempts: Attempt[]) {
  return JSON.stringify({ app: 'musician-lab', version: 1, attempts })
}

function isAttempt(a: Partial<Attempt> | null): a is Attempt {
  return !!a && ['answeredAt', 'sessionId', 'exercise', 'skill', 'timbre'].every(k => typeof a[k as keyof Attempt] === 'string')
    && !Number.isNaN(Date.parse(a.answeredAt!)) && typeof a.correct === 'boolean' && typeof a.plays === 'number'
    && (a.responseMs === null || typeof a.responseMs === 'number') && a.expected !== undefined && a.given !== undefined
}

/** Lança erro se o arquivo não for um backup íntegro. */
export function parseBackup(text: string): Attempt[] {
  const data = JSON.parse(text)
  if (data?.app !== 'musician-lab' || data.version !== 1 || !Array.isArray(data.attempts) || !data.attempts.every(isAttempt)) {
    throw new Error('Backup inválido')
  }
  return data.attempts
}

/** Devolve só o que ainda não existe, sem os ids do navegador de origem. */
export function newAttempts(existing: Attempt[], incoming: Attempt[]): Attempt[] {
  const key = (a: Attempt) => `${a.answeredAt}|${a.sessionId}|${a.skill}`
  const seen = new Set(existing.map(key))
  return incoming.filter(a => !seen.has(key(a)) && !!seen.add(key(a))).map(({ id: _, ...rest }) => rest)
}
