import { useState } from 'react'
import type { Timbre } from '../audio/player'
import { intervalExercise, type IntervalSettings } from '../exercises/intervals/exercise'
import { INTERVALS } from '../music/intervals'

type Props = {
  settings: IntervalSettings
  timbre: Timbre
  onApply: (settings: IntervalSettings, timbre: Timbre) => void
  onClose: () => void
}

function Segmented<T extends string>({ title, hint, value, options, onChange }: { title: string; hint: string; value: T; options: [T, string][]; onChange: (value: T) => void }) {
  return <div className="settings-row"><div><strong>{title}</strong><span>{hint}</span></div><div className="segmented">{options.map(([option, label]) => <button key={option} className={value === option ? 'selected' : ''} aria-pressed={value === option} onClick={() => onChange(option)}>{label}</button>)}</div></div>
}

export default function SettingsPanel({ settings, timbre, onApply, onClose }: Props) {
  // Rascunho: nada vale antes de "Aplicar"; "Fechar" descarta.
  const [draft, setDraft] = useState(settings)
  const [draftTimbre, setDraftTimbre] = useState(timbre)
  const { enabled, mode, direction } = draft
  const toggle = (s: number) => setDraft({ ...draft, enabled: enabled.includes(s) ? enabled.filter(n => n !== s) : [...enabled, s].sort((a, b) => a - b) })

  return (
    <section className="settings-panel">
      <div className="section-heading"><div><span className="eyebrow">PERSONALIZE</span><h3>Configurações do exercício</h3></div><button className="text-button" onClick={onClose}>Fechar</button></div>
      <Segmented title="Tipo de exercício" hint="Como as notas serão apresentadas" value={mode} options={[['melodic', 'Melódico'], ['harmonic', 'Harmônico']]} onChange={mode => setDraft({ ...draft, mode })}/>
      {mode === 'melodic' && <Segmented title="Direção" hint="Sentido do segundo som" value={direction} options={[['up', 'Ascendente'], ['down', 'Descendente']]} onChange={direction => setDraft({ ...draft, direction })}/>}
      <Segmented title="Timbre" hint="Instrumento virtual" value={draftTimbre} options={[['piano', 'Piano'], ['guitar', 'Guitarra limpa']]} onChange={setDraftTimbre}/>
      <div className="interval-select"><div className="interval-select-title"><strong>Intervalos incluídos</strong><span>{enabled.length} selecionados</span></div><div className="interval-chips">{INTERVALS.map(i => <button key={i.semitones} className={enabled.includes(i.semitones) ? 'chip chosen' : 'chip'} aria-pressed={enabled.includes(i.semitones)} onClick={() => toggle(i.semitones)}>{i.short}</button>)}</div></div>
      <div className="settings-footer"><button className="text-button" onClick={() => setDraft({ ...draft, enabled: intervalExercise.defaultSettings.enabled })}>Restaurar todos</button><button className="primary-button small" disabled={!enabled.length} onClick={() => onApply(draft, draftTimbre)}>Aplicar configurações</button></div>
    </section>
  )
}
