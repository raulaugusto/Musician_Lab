export type Attempt = {
  id?: number
  answeredAt: string // ISO 8601
  sessionId: string
  exercise: string
  skill: string
  expected: unknown
  given: unknown
  correct: boolean
  plays: number // quantas vezes a questão foi ouvida
  responseMs: number | null // da primeira audição até a resposta
  timbre: string
}

const STORE = 'attempts'
let database: Promise<IDBDatabase> | null = null

function open() {
  return database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('musician-lab', 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => { database = null; reject(request.error) }
  })
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>) {
  const db = await open()
  return new Promise<T>((resolve, reject) => {
    const transaction = db.transaction(STORE, mode)
    const request = action(transaction.objectStore(STORE))
    // Só confirma depois que a transação termina, ou seja, com o dado gravado.
    transaction.oncomplete = () => resolve(request.result)
    transaction.onabort = () => reject(transaction.error)
  })
}

export const addAttempt = (attempt: Attempt) => run('readwrite', store => store.add(attempt))
export const countAttempts = () => run('readonly', store => store.count())
export const clearAttempts = () => run('readwrite', store => store.clear())
export const getAttempts = () => run('readonly', store => store.getAll() as IDBRequest<Attempt[]>)

/** Grava várias tentativas em uma única transação: ou entram todas, ou nenhuma. */
export async function addAttempts(attempts: Attempt[]) {
  if (!attempts.length) return
  await run('readwrite', store => attempts.map(a => store.add(a))[0])
}
