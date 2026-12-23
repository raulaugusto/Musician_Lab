import { useEffect, useState, type ChangeEvent } from 'react'
import { INTERVALS } from '../music/intervals'
import { confusions, scoreBy, weekOf, type Score } from '../session/stats'
import { addAttempts, clearAttempts, getAttempts, type Attempt } from '../storage/attempts'
import { newAttempts, parseBackup, toBackup } from '../storage/backup'

const intervalName = (s: number) => INTERVALS.find(i => i.semitones === s)?.name ?? String(s)
const MODES: Record<string, string> = { 'melodic:up': 'Melódico ascendente', 'melodic:down': 'Melódico descendente', 'harmonic:up': 'Harmônico' }

function Bars({ title, scores, label }: { title: string; scores: Score[]; label: (key: string) => string }) {
  return <section className="progress-card"><h3>{title}</h3>{scores.map(s => {
    const percent = Math.round(s.correct / s.total * 100)
    return <div className="bar-row" key={s.key}><span>{label(s.key)}</span><div className="bar"><div style={{ width: `${percent}%` }}/></div><small>{percent}% · {s.correct}/{s.total}</small></div>
  })}</section>
}

export default function Progress({ onImported, onCleared }: { onImported: () => void; onCleared: () => void }) {
  const [attempts, setAttempts] = useState<Attempt[] | null>(null)
  const [message, setMessage] = useState('')
  const [confirming, setConfirming] = useState(false)
  const load = () => getAttempts().then(setAttempts, () => setMessage('Não foi possível ler o histórico.'))
  useEffect(() => { load() }, [])

  async function exportFile() {
    const url = URL.createObjectURL(new Blob([toBackup(await getAttempts())], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `musician-lab-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function importFile(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    try {
      const added = newAttempts(await getAttempts(), parseBackup(await file.text()))
      await addAttempts(added)
      setMessage(`Importação concluída. Respostas novas: ${added.length}.`)
      await load()
      onImported()
    } catch { setMessage('Não foi possível importar. Verifique se o arquivo é um backup do Musician Lab.') }
    input.value = ''
  }

  async function clearHistory() {
    try {
      await clearAttempts()
      setMessage('Histórico apagado.')
      await load()
      onCleared()
    } catch { setMessage('Não foi possível apagar o histórico.') }
    setConfirming(false)
  }

  const list = (attempts ?? []).filter(a => a.exercise === 'intervals')
  const mistakes = confusions(list)
  return <div className="progress">
    <div className="backup"><button className="primary-button" onClick={exportFile} disabled={!attempts?.length}>Exportar histórico</button><label className="primary-button">Importar backup<input type="file" accept=".json,application/json" onChange={importFile}/></label><button className="text-button danger" onClick={() => setConfirming(true)} disabled={!attempts?.length}>Limpar histórico</button><span role="status">{message}</span></div>
    {confirming && <div className="feedback bad" role="alert"><span>Apagar todas as {attempts?.length} respostas? Não dá para desfazer. Exporte antes se quiser guardar uma cópia. Suas configurações são mantidas.</span><div className="backup"><button className="text-button" onClick={() => setConfirming(false)}>Cancelar</button><button className="primary-button" onClick={clearHistory}>Apagar tudo</button></div></div>}
    {!list.length ? <p>{attempts ? 'Responda alguns exercícios para ver seu progresso.' : 'Carregando…'}</p> : <>
      <Bars title="Por intervalo" scores={scoreBy(list, a => String(a.expected)).sort((a, b) => Number(a.key) - Number(b.key))} label={k => intervalName(Number(k))}/>
      <Bars title="Por modo" scores={scoreBy(list, a => a.skill.split(':').slice(2).join(':'))} label={k => MODES[k] ?? k}/>
      <Bars title="Últimas 8 semanas com treino" scores={scoreBy(list, a => weekOf(a.answeredAt)).sort((a, b) => a.key.localeCompare(b.key)).slice(-8)} label={k => `Semana de ${k.split('-').reverse().join('/')}`}/>
      <section className="progress-card"><h3>Confusões mais frequentes</h3>{mistakes.length ? mistakes.map(m => <p key={`${m.expected}-${m.given}`}>Era <strong>{intervalName(m.expected)}</strong>, você respondeu <strong>{intervalName(m.given)}</strong> ({m.total}×)</p>) : <p>Nenhum erro registrado.</p>}</section>
    </>}
  </div>
}
