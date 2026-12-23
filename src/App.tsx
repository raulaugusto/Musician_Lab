import { useState } from 'react'
import { Settings2 } from 'lucide-react'
import type { Timbre } from './audio/player'
import { chordExercise } from './exercises/chords/exercise'
import { intervalExercise } from './exercises/intervals/exercise'
import { useExerciseSession } from './session/useExerciseSession'
import { CHORDS } from './music/chords'
import { INTERVALS } from './music/intervals'
import { loadPreference } from './storage/preferences'
import ExerciseCard from './ui/ExerciseCard'
import Progress from './ui/Progress'
import Segmented from './ui/Segmented'
import SessionStats from './ui/SessionStats'
import SettingsPanel from './ui/SettingsPanel'
import Sidebar, { type View } from './ui/Sidebar'
import Welcome from './ui/Welcome'

const TITLES: Record<View, string> = { intervals: 'Intervalos', chords: 'Acordes', progress: 'Progresso' }

export default function App() {
  const [timbre, setTimbre] = useState<Timbre>(() => loadPreference('timbre') === 'guitar' ? 'guitar' : 'piano')
  const intervals = useExerciseSession(intervalExercise, timbre, setTimbre)
  const chords = useExerciseSession(chordExercise, timbre, setTimbre)
  const [view, setView] = useState<View>('intervals')
  const [showSettings, setShowSettings] = useState(false)
  const session = view === 'chords' ? chords : intervals
  const { savedCount, storageError } = session
  const close = () => setShowSettings(false)

  function changeView(next: View) {
    session.stop()
    close()
    // Cada sessão guarda sua contagem; atualiza a que vai aparecer.
    ;(next === 'chords' ? chords : intervals).refreshCount()
    setView(next)
  }

  const { mode, direction } = intervals.settings
  return (
    <div className="app-shell">
      <Sidebar view={view} onChange={changeView}/>
      <main className="main">
        <header className="topbar"><div><span className="eyebrow">SEU ESPAÇO DE ESTUDO</span><h1>{TITLES[view]}</h1></div>{view !== 'progress' && <button className="icon-button" onClick={() => setShowSettings(v => !v)} aria-label="Configurações"><Settings2 size={19}/></button>}</header>
        {view === 'progress' ? <Progress onImported={intervals.refreshCount} onCleared={() => { intervals.resetHistory(); chords.resetHistory() }}/> : <>
          <Welcome/>
          <SessionStats stats={session.stats}/>
          {view === 'intervals' ? <>
            {showSettings && <SettingsPanel settings={intervals.settings} defaults={intervalExercise.defaultSettings} noun="Intervalos" items={INTERVALS.map(i => ({ value: i.semitones, label: i.short }))} timbre={timbre} onClose={close} onApply={(s, t) => { intervals.applySettings(s, t); close() }} options={(draft, change) => <>
              <Segmented title="Tipo de exercício" hint="Como as notas serão apresentadas" value={draft.mode} options={[['melodic', 'Melódico'], ['harmonic', 'Harmônico']]} onChange={mode => change({ mode })}/>
              {draft.mode === 'melodic' && <Segmented title="Direção" hint="Sentido do segundo som" value={draft.direction} options={[['up', 'Ascendente'], ['down', 'Descendente']]} onChange={direction => change({ direction })}/>}
            </>}/>}
            <ExerciseCard key="intervals" exercise={intervalExercise} session={intervals} text={{ kind: 'EXERCÍCIO 01 · INTERVALOS', title: 'Qual intervalo você ouviu?', description: 'Ouça as duas notas e identifique a distância entre elas.', listen: mode === 'harmonic' ? 'Duas notas simultâneas' : `Duas notas em sequência · ${direction === 'up' ? 'ascendente' : 'descendente'}` }}/>
          </> : <>
            {showSettings && <SettingsPanel settings={chords.settings} defaults={chordExercise.defaultSettings} noun="Acordes" items={CHORDS.map(c => ({ value: c.id, label: c.short }))} timbre={timbre} onClose={close} onApply={(s, t) => { chords.applySettings(s, t); close() }} options={(draft, change) =>
              <Segmented title="Apresentação" hint="Notas juntas ou em sequência" value={draft.style} options={[['block', 'Bloco'], ['arpeggio', 'Arpejo']]} onChange={style => change({ style })}/>}/>}
            <ExerciseCard key="chords" exercise={chordExercise} session={chords} text={{ kind: 'EXERCÍCIO 02 · ACORDES', title: 'Qual acorde você ouviu?', description: 'Identifique a qualidade do acorde, em posição fundamental.', listen: chords.settings.style === 'block' ? 'Notas simultâneas' : 'Arpejo ascendente' }}/>
          </>}
        </>}
        <footer className="footer"><span>Musician Lab · Versão 0.1.0</span><span role="status">{storageError ? 'Não foi possível acessar o histórico neste navegador.' : `${savedCount ?? '…'} ${savedCount === 1 ? 'resposta' : 'respostas'} no histórico, salvo neste navegador.`}</span></footer>
      </main>
    </div>
  )
}
