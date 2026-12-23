import { useState } from 'react'
import { AudioLines, BookOpen, Brain, ChartNoAxesColumnIncreasing, CircleHelp, Headphones, Music2, Play, RotateCcw, Settings2, Sparkles, Target, Trophy } from 'lucide-react'
import { INTERVALS } from './music/intervals'
import { intervalExercise } from './exercises/intervals/exercise'
import { useExerciseSession } from './session/useExerciseSession'
import Progress from './ui/Progress'

export default function App() {
  const {
    settings, question, answer, result, showFeedback, stats, timbre, loading, audioError,
    savedCount, storageError, refreshCount, stop, next, submit, replay, changeTimbre, updateSettings, dismissFeedback,
  } = useExerciseSession(intervalExercise)
  const { enabled, mode, direction } = settings
  const [showSettings, setShowSettings] = useState(false)
  const [view, setView] = useState<'train' | 'progress'>('train')
  const accuracy = stats.total ? Math.round(stats.correct / stats.total * 100) : 0

  function toggleInterval(semitones: number) {
    updateSettings({ enabled: enabled.includes(semitones) ? enabled.filter(n => n !== semitones) : [...enabled, semitones].sort((a, b) => a - b) })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Music2 size={21}/></div><div><strong>Musician Lab</strong><span>Treinamento musical</span></div></div>
        <div className="side-label">APRENDIZADO</div>
        <nav>
          <button className={`nav-item ${view === 'train' ? 'active' : 'muted'}`} onClick={() => setView('train')} aria-label="Ear Training"><Headphones size={18}/> Ear Training</button>
          <button className={`nav-item ${view === 'progress' ? 'active' : 'muted'}`} onClick={() => { stop(); setView('progress') }} aria-label="Progresso"><ChartNoAxesColumnIncreasing size={18}/> Progresso</button>
          <a className="nav-item muted"><Target size={18}/> Fretboard <small>Em breve</small></a>
          <a className="nav-item muted"><AudioLines size={18}/> Transcription <small>Em breve</small></a>
          <a className="nav-item muted"><Sparkles size={18}/> Improvisation <small>Em breve</small></a>
          <a className="nav-item muted"><BookOpen size={18}/> Music Theory <small>Em breve</small></a>
        </nav>
        <div className="sidebar-bottom"><div className="avatar">ML</div><div><strong>Prática pessoal</strong><span>Perfil local</span></div></div>
      </aside>

      <main className="main">
        <header className="topbar"><div><span className="eyebrow">SEU ESPAÇO DE ESTUDO</span><h1>{view === 'train' ? 'Ear Training' : 'Progresso'}</h1></div>{view === 'train' && <button className="icon-button" onClick={() => setShowSettings(v => !v)} aria-label="Configurações"><Settings2 size={19}/></button>}</header>
        {view === 'progress' ? <Progress onImported={refreshCount}/> : <>
        <section className="welcome"><div><div className="welcome-tag"><Sparkles size={14}/> TREINO DE PERCEPÇÃO</div><h2>Treine seu ouvido.<br/><em>Entenda a música.</em></h2><p>Reconheça relações sonoras e transforme percepção em vocabulário musical.</p></div><div className="welcome-art"><div className="orb orb-one"/><div className="orb orb-two"/><AudioLines size={78} strokeWidth={1.1}/><span>LISTEN · IDENTIFY · PLAY</span></div></section>

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-icon purple"><ChartNoAxesColumnIncreasing size={18}/></div><span>Precisão</span><strong>{accuracy}%</strong><small>{stats.correct} de {stats.total} acertos</small></div>
          <div className="stat-card"><div className="stat-icon blue"><Trophy size={18}/></div><span>Sequência atual</span><strong>{stats.streak}</strong><small>respostas corretas seguidas</small></div>
          <div className="stat-card"><div className="stat-icon amber"><Brain size={18}/></div><span>Questões respondidas</span><strong>{stats.total}</strong><small>nesta sessão</small></div>
        </section>

        {showSettings && <section className="settings-panel">
          <div className="section-heading"><div><span className="eyebrow">PERSONALIZE</span><h3>Configurações do exercício</h3></div><button className="text-button" onClick={() => setShowSettings(false)}>Fechar</button></div>
          <div className="settings-row"><div><strong>Tipo de exercício</strong><span>Como as notas serão apresentadas</span></div><div className="segmented"><button className={mode === 'melodic' ? 'selected' : ''} onClick={() => {updateSettings({ mode: 'melodic' }, true)}}>Melódico</button><button className={mode === 'harmonic' ? 'selected' : ''} onClick={() => {updateSettings({ mode: 'harmonic' }, true)}}>Harmônico</button></div></div>
          {mode === 'melodic' && <div className="settings-row"><div><strong>Direção</strong><span>Sentido do segundo som</span></div><div className="segmented"><button className={direction === 'up' ? 'selected' : ''} onClick={() => {updateSettings({ direction: 'up' }, true)}}>Ascendente</button><button className={direction === 'down' ? 'selected' : ''} onClick={() => {updateSettings({ direction: 'down' }, true)}}>Descendente</button></div></div>}
          <div className="settings-row"><div><strong>Timbre</strong><span>Instrumento virtual</span></div><div className="segmented"><button className={timbre === 'piano' ? 'selected' : ''} onClick={() => changeTimbre('piano')}>Piano</button><button className={timbre === 'guitar' ? 'selected' : ''} onClick={() => changeTimbre('guitar')}>Guitarra limpa</button></div></div>
          <div className="interval-select"><div className="interval-select-title"><strong>Intervalos incluídos</strong><span>{enabled.length} selecionados</span></div><div className="interval-chips">{INTERVALS.map(i => <button key={i.semitones} className={enabled.includes(i.semitones) ? 'chip chosen' : 'chip'} onClick={() => toggleInterval(i.semitones)}>{i.short}</button>)}</div></div>
          <div className="settings-footer"><button className="text-button" onClick={() => updateSettings({ enabled: intervalExercise.defaultSettings.enabled })}>Restaurar todos</button><button className="primary-button small" disabled={!enabled.length} onClick={() => {next();setShowSettings(false)}}>Aplicar configurações</button></div>
        </section>}

        <section className="exercise-layout">
          <div className="exercise-card">
            <div className="exercise-top"><div><span className="eyebrow">EXERCÍCIO 01 · INTERVALOS</span><h3>Qual intervalo você ouviu?</h3></div><span className="level-pill">AVANÇADO</span></div>
            <p className="exercise-desc">Ouça as duas notas e identifique a distância entre elas.</p>
            <div className="listen-area"><div className="sound-visual"><span/><span/><span/><span/><span/><span/><span/></div><div className="listen-copy"><strong aria-live="polite">{loading ? 'Carregando amostras…' : 'Pronto para ouvir?'}</strong><span>{mode === 'melodic' ? `Duas notas em sequência · ${direction === 'up' ? 'ascendente' : 'descendente'}` : 'Duas notas simultâneas'}</span></div><button className="play-button" onClick={replay} disabled={loading} aria-label="Ouvir intervalo"><Play size={21} fill="currentColor"/></button></div>
            {audioError && <div className="feedback bad" role="alert"><span>{audioError}</span></div>}
            <div className="answer-header"><strong>Selecione sua resposta</strong><span>12 possibilidades</span></div>
            <div className="answers-grid">{intervalExercise.choices(settings).map(c => <button key={c.value} disabled={result !== null} className={`answer-option ${result?.expected === c.value ? 'correct' : ''} ${answer === c.value && !result?.correct ? 'wrong' : ''}`} onClick={() => submit(c.value)}><span>{c.label}</span><small>{c.detail}</small></button>)}</div>
            {showFeedback && <div className={`feedback ${result?.correct ? 'good' : 'bad'}`}><div><strong>{result?.correct ? 'Muito bem!' : 'Quase! Continue praticando.'}</strong><span>{intervalExercise.describe(question)}</span></div><button className="text-button" onClick={dismissFeedback}><CircleHelp size={15}/> Entendi</button></div>}
            <div className="exercise-footer"><span><RotateCcw size={14}/> Você pode ouvir novamente antes de responder.</span><button className="primary-button" onClick={() => next()} disabled={result === null}>Próximo exercício <span>→</span></button></div>
          </div>
          <aside className="side-card"><div className="side-card-icon"><Brain size={20}/></div><span className="eyebrow">DICA DE ESTUDO</span><h3>Pense em função, não apenas em distância.</h3><p>Ao ouvir um intervalo, tente também imaginar sua relação com a tônica. Essa associação será útil ao identificar melodias e improvisar.</p><div className="tip-line"/><span className="tip-foot">PERCEPÇÃO RELATIVA · PRÁTICA CONSCIENTE</span></aside>
        </section>
        </>}
        <footer className="footer"><span>Musician Lab · Versão 0.1.0</span><span role="status">{storageError ? 'Não foi possível acessar o histórico neste navegador.' : `${savedCount ?? '…'} ${savedCount === 1 ? 'resposta' : 'respostas'} no histórico, salvo neste navegador.`}</span></footer>
      </main>
    </div>
  )
}
