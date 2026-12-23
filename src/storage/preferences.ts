const PREFIX = 'musician-lab:'

export function loadPreference(key: string): unknown {
  try { return JSON.parse(localStorage.getItem(PREFIX + key) ?? 'null') }
  catch { return null }
}

export function savePreference(key: string, value: unknown) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)) }
  catch { /* sem armazenamento: o treino continua, só não lembra a escolha */ }
}
