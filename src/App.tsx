import { useState } from 'react'
import { Settings2 } from 'lucide-react'
import { intervalExercise } from './exercises/intervals/exercise'
import { useExerciseSession } from './session/useExerciseSession'
import ExerciseCard from './ui/ExerciseCard'
import Progress from './ui/Progress'
import SessionStats from './ui/SessionStats'
import SettingsPanel from './ui/SettingsPanel'
import Sidebar, { type View } from './ui/Sidebar'
import Welcome from './ui/Welcome'

export default function App() {
  const session = useExerciseSession(intervalExercise)
  const [view, setView] = useState<View>('train')
  const [showSettings, setShowSettings] = useState(false)
  const { savedCount, storageError } = session

  function changeView(next: View) {
    if (next === 'progress') { session.stop(); setShowSettings(false) }
    setView(next)
  }

  return (
    <div className="app-shell">
      <Sidebar view={view} onChange={changeView}/>
      <main className="main">
        <header className="topbar"><div><span className="eyebrow">SEU ESPAÇO DE ESTUDO</span><h1>{view === 'train' ? 'Ear Training' : 'Progresso'}</h1></div>{view === 'train' && <button className="icon-button" onClick={() => setShowSettings(v => !v)} aria-label="Configurações"><Settings2 size={19}/></button>}</header>
        {view === 'progress' ? <Progress onImported={session.refreshCount} onCleared={session.resetHistory}/> : <>
          <Welcome/>
          <SessionStats stats={session.stats}/>
          {showSettings && <SettingsPanel settings={session.settings} timbre={session.timbre} onClose={() => setShowSettings(false)} onApply={(settings, timbre) => { session.applySettings(settings, timbre); setShowSettings(false) }}/>}
          <ExerciseCard session={session}/>
        </>}
        <footer className="footer"><span>Musician Lab · Versão 0.1.0</span><span role="status">{storageError ? 'Não foi possível acessar o histórico neste navegador.' : `${savedCount ?? '…'} ${savedCount === 1 ? 'resposta' : 'respostas'} no histórico, salvo neste navegador.`}</span></footer>
      </main>
    </div>
  )
}
