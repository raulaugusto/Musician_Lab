import { useEffect, useState } from 'react'
import { addAttempt, countAttempts, type Attempt } from '../storage/attempts'

/** Histórico compartilhado: um só contador para todos os exercícios. */
export function useHistory() {
  const [savedCount, setSavedCount] = useState<number | null>(null)
  const [storageError, setStorageError] = useState(false)
  const fail = () => setStorageError(true)
  const refresh = () => countAttempts().then(n => { setSavedCount(n); setStorageError(false) }, fail)
  useEffect(() => { refresh() }, [])
  const save = (attempt: Attempt) => { addAttempt(attempt).then(refresh, fail) }
  return { savedCount, storageError, refresh, save }
}
