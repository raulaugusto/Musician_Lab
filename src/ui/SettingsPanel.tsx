import { useState, type ReactNode } from 'react'
import type { Timbre } from '../audio/player'
import Segmented from './Segmented'

type Props<V, S extends { enabled: V[] }> = {
  settings: S
  defaults: S
  items: { value: V; label: string }[]
  noun: string
  options: (draft: S, change: (patch: Partial<S>) => void) => ReactNode
  timbre: Timbre
  onApply: (settings: S, timbre: Timbre) => void
  onClose: () => void
}

export default function SettingsPanel<V, S extends { enabled: V[] }>({ settings, defaults, items, noun, options, timbre, onApply, onClose }: Props<V, S>) {
  // Rascunho: nada vale antes de "Aplicar"; "Fechar" descarta.
  const [draft, setDraft] = useState(settings)
  const [draftTimbre, setDraftTimbre] = useState(timbre)
  const change = (patch: Partial<S>) => setDraft({ ...draft, ...patch })
  // Mantém a ordem do catálogo.
  const toggle = (v: V) => setDraft({ ...draft, enabled: items.map(i => i.value).filter(x => (x === v) !== draft.enabled.includes(x)) })

  return (
    <section className="settings-panel">
      <div className="section-heading"><div><span className="eyebrow">PERSONALIZE</span><h3>Configurações do exercício</h3></div><button className="text-button" onClick={onClose}>Fechar</button></div>
      {options(draft, change)}
      <Segmented title="Timbre" hint="Instrumento virtual" value={draftTimbre} options={[['piano', 'Piano'], ['guitar', 'Guitarra limpa']]} onChange={setDraftTimbre}/>
      <div className="interval-select"><div className="interval-select-title"><strong>{noun} incluídos</strong><span>{draft.enabled.length} selecionados</span></div><div className="interval-chips">{items.map(i => <button key={String(i.value)} className={draft.enabled.includes(i.value) ? 'chip chosen' : 'chip'} aria-pressed={draft.enabled.includes(i.value)} onClick={() => toggle(i.value)}>{i.label}</button>)}</div></div>
      <div className="settings-footer"><button className="text-button" onClick={() => setDraft({ ...draft, enabled: defaults.enabled })}>Restaurar todos</button><button className="primary-button small" disabled={!draft.enabled.length} onClick={() => onApply(draft, draftTimbre)}>Aplicar configurações</button></div>
    </section>
  )
}
