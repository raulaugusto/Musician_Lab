import { useState } from 'react'
import { Settings2 } from 'lucide-react'
import { stopAudio, type Timbre } from './audio/player'
import { useHistory } from './session/useHistory'
import { loadPreference } from './storage/preferences'
import { MODULES } from './ui/modules/registry'
import Progress from './ui/Progress'
import Sidebar from './ui/Sidebar'
import Welcome from './ui/Welcome'

export default function App() {
  const [timbre, setTimbre] = useState<Timbre>(() => loadPreference('timbre') === 'guitar' ? 'guitar' : 'piano')
  const [view, setView] = useState(MODULES[0].id)
  const [showSettings, setShowSettings] = useState(false)
  const [resets, setResets] = useState(0)
  const { savedCount, storageError, refresh, save } = useHistory()
  const current = MODULES.find(m => m.id === view) // indefinido na tela Progresso

  function changeView(next: string) {
    stopAudio()
    setShowSettings(false)
    setView(next)
  }

  return (
    <div className="app-shell">
      <Sidebar view={view} modules={MODULES} onChange={changeView}/>
      <main className="main">
        <header className="topbar"><div><span className="eyebrow">SEU ESPAÇO DE ESTUDO</span><h1>{current?.title ?? 'Progresso'}</h1></div>{current && <button className="icon-button" onClick={() => setShowSettings(v => !v)} aria-label="Configurações"><Settings2 size={19}/></button>}</header>
        {current ? <Welcome/> : <Progress onImported={refresh} onCleared={() => { refresh(); setResets(n => n + 1) }}/>}
        {MODULES.map(({ id, Component }) => <Component key={id} active={id === view} timbre={timbre} setTimbre={setTimbre} saveAttempt={save} showSettings={showSettings} closeSettings={() => setShowSettings(false)} resetSignal={resets}/>)}
        <footer className="footer"><span>Musician Lab · Versão 0.1.0</span><span role="status">{storageError ? 'Não foi possível acessar o histórico neste navegador.' : `${savedCount ?? '…'} ${savedCount === 1 ? 'resposta' : 'respostas'} no histórico, salvo neste navegador.`}</span></footer>
      </main>
    </div>
  )
}
