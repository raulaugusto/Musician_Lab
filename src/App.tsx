import { useMemo, useState } from 'react'
import { AudioLines, BookOpen, Brain, ChartNoAxesColumnIncreasing, CircleHelp, Headphones, Music2, Play, RotateCcw, Settings2, Sparkles, Target, Trophy } from 'lucide-react'
import { INTERVALS } from './music/intervals'
import { playInterval, type Timbre } from './music/audio'

type Mode = 'melodic' | 'harmonic'
type Direction = 'up' | 'down'
type Question = { semitones: number; root: number; mode: Mode; direction: Direction }

const initialEnabled = INTERVALS.map(i => i.semitones)
const midiNames = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']

function makeQuestion(enabled: number[], mode: Mode, direction: Direction): Question {
  const choices = enabled.length ? enabled : [3, 4, 7]
  const semitones = choices[Math.floor(Math.random() * choices.length)]
  // Keep both notes within a comfortable guitar/piano register.
  const root = 48 + Math.floor(Math.random() * 13)
  return { semitones, root, mode, direction: mode === 'harmonic' ? 'up' : direction }
}

function noteName(midi: number) {
  return `${midiNames[midi % 12]}${Math.floor(midi / 12) - 1}`
}

export default function App() {
  const [enabled, setEnabled] = useState<number[]>(initialEnabled)
  const [mode, setMode] = useState<Mode>('melodic')
  const [direction, setDirection] = useState<Direction>('up')
  const [timbre, setTimbre] = useState<Timbre>('piano')
  const [question, setQuestion] = useState<Question>(() => makeQuestion(initialEnabled, 'melodic', 'up'))
  const [answer, setAnswer] = useState<number | null>(null)
  const [stats, setStats] = useState({ correct: 0, total: 0, streak: 0 })
  const [showSettings, setShowSettings] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)

  const current = INTERVALS.find(i => i.semitones === question.semitones)!
  const accuracy = stats.total ? Math.round(stats.correct / stats.total * 100) : 0
  const playedRoot = noteName(question.root)
  const choices = useMemo(() => INTERVALS, [])

  async function replay() {
    try { await playInterval(question.root, question.semitones, question.mode, question.direction, timbre) }
    catch { alert('Não foi possível iniciar o áudio. Verifique o volume e tente novamente.') }
  }

  function nextQuestion() {
    setAnswer(null)
    setShowAnswer(false)
    setQuestion(makeQuestion(enabled, mode, direction))
  }

  function submit(value: number) {
    if (answer !== null) return
    setAnswer(value)
    setShowAnswer(true)
    const isCorrect = value === question.semitones
    setStats(s => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1, streak: isCorrect ? s.streak + 1 : 0 }))
  }

  function toggleInterval(semitones: number) {
    setEnabled(old => old.includes(semitones) ? old.filter(n => n !== semitones) : [...old, semitones].sort((a,b) => a-b))
  }

  const isCorrect = answer === question.semitones

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Music2 size={21}/></div><div><strong>Musician Lab</strong><span>Treinamento musical</span></div></div>
        <div className="side-label">APRENDIZADO</div>
        <nav>
          <a className="nav-item active"><Headphones size={18}/> Ear Training <span className="nav-dot"/></a>
          <a className="nav-item muted"><Target size={18}/> Fretboard <small>Em breve</small></a>
          <a className="nav-item muted"><AudioLines size={18}/> Transcription <small>Em breve</small></a>
          <a className="nav-item muted"><Sparkles size={18}/> Improvisation <small>Em breve</small></a>
          <a className="nav-item muted"><BookOpen size={18}/> Music Theory <small>Em breve</small></a>
        </nav>
        <div className="sidebar-bottom"><div className="avatar">ML</div><div><strong>Prática pessoal</strong><span>Perfil local</span></div></div>
      </aside>

      <main className="main">
        <header className="topbar"><div><span className="eyebrow">SEU ESPAÇO DE ESTUDO</span><h1>Ear Training</h1></div><button className="icon-button" onClick={() => setShowSettings(v => !v)} aria-label="Configurações"><Settings2 size={19}/></button></header>
        <section className="welcome"><div><div className="welcome-tag"><Sparkles size={14}/> TREINO DE PERCEPÇÃO</div><h2>Treine seu ouvido.<br/><em>Entenda a música.</em></h2><p>Reconheça relações sonoras e transforme percepção em vocabulário musical.</p></div><div className="welcome-art"><div className="orb orb-one"/><div className="orb orb-two"/><AudioLines size={78} strokeWidth={1.1}/><span>LISTEN · IDENTIFY · PLAY</span></div></section>

        <section className="stats-grid">
          <div className="stat-card"><div className="stat-icon purple"><ChartNoAxesColumnIncreasing size={18}/></div><span>Precisão</span><strong>{accuracy}%</strong><small>{stats.correct} de {stats.total} acertos</small></div>
          <div className="stat-card"><div className="stat-icon blue"><Trophy size={18}/></div><span>Sequência atual</span><strong>{stats.streak}</strong><small>respostas corretas seguidas</small></div>
          <div className="stat-card"><div className="stat-icon amber"><Brain size={18}/></div><span>Questões respondidas</span><strong>{stats.total}</strong><small>nesta sessão</small></div>
        </section>

        {showSettings && <section className="settings-panel">
          <div className="section-heading"><div><span className="eyebrow">PERSONALIZE</span><h3>Configurações do exercício</h3></div><button className="text-button" onClick={() => setShowSettings(false)}>Fechar</button></div>
          <div className="settings-row"><div><strong>Tipo de exercício</strong><span>Como as notas serão apresentadas</span></div><div className="segmented"><button className={mode === 'melodic' ? 'selected' : ''} onClick={() => {setMode('melodic'); setQuestion(makeQuestion(enabled,'melodic',direction)); setAnswer(null)}}>Melódico</button><button className={mode === 'harmonic' ? 'selected' : ''} onClick={() => {setMode('harmonic'); setQuestion(makeQuestion(enabled,'harmonic',direction)); setAnswer(null)}}>Harmônico</button></div></div>
          {mode === 'melodic' && <div className="settings-row"><div><strong>Direção</strong><span>Sentido do segundo som</span></div><div className="segmented"><button className={direction === 'up' ? 'selected' : ''} onClick={() => {setDirection('up'); setQuestion(makeQuestion(enabled,mode,'up')); setAnswer(null)}}>Ascendente</button><button className={direction === 'down' ? 'selected' : ''} onClick={() => {setDirection('down'); setQuestion(makeQuestion(enabled,mode,'down')); setAnswer(null)}}>Descendente</button></div></div>}
          <div className="settings-row"><div><strong>Timbre</strong><span>Instrumento virtual</span></div><div className="segmented"><button className={timbre === 'piano' ? 'selected' : ''} onClick={() => setTimbre('piano')}>Piano</button><button className={timbre === 'guitar' ? 'selected' : ''} onClick={() => setTimbre('guitar')}>Guitarra</button></div></div>
          <div className="interval-select"><div className="interval-select-title"><strong>Intervalos incluídos</strong><span>{enabled.length} selecionados</span></div><div className="interval-chips">{INTERVALS.map(i => <button key={i.semitones} className={enabled.includes(i.semitones) ? 'chip chosen' : 'chip'} onClick={() => toggleInterval(i.semitones)}>{i.short}</button>)}</div></div>
          <div className="settings-footer"><button className="text-button" onClick={() => setEnabled(initialEnabled)}>Restaurar todos</button><button className="primary-button small" disabled={!enabled.length} onClick={() => {setQuestion(makeQuestion(enabled,mode,direction));setAnswer(null);setShowAnswer(false);setShowSettings(false)}}>Aplicar configurações</button></div>
        </section>}

        <section className="exercise-layout">
          <div className="exercise-card">
            <div className="exercise-top"><div><span className="eyebrow">EXERCÍCIO 01 · INTERVALOS</span><h3>Qual intervalo você ouviu?</h3></div><span className="level-pill">AVANÇADO</span></div>
            <p className="exercise-desc">Ouça as duas notas e identifique a distância entre elas.</p>
            <div className="listen-area"><div className="sound-visual"><span/><span/><span/><span/><span/><span/><span/></div><div className="listen-copy"><strong>Pronto para ouvir?</strong><span>{mode === 'melodic' ? `Duas notas em sequência · ${direction === 'up' ? 'ascendente' : 'descendente'}` : 'Duas notas simultâneas'}</span></div><button className="play-button" onClick={replay}><Play size={21} fill="currentColor"/></button></div>
            <div className="answer-header"><strong>Selecione sua resposta</strong><span>12 possibilidades</span></div>
            <div className="answers-grid">{choices.map(i => <button key={i.semitones} disabled={answer !== null} className={`answer-option ${answer !== null && i.semitones === question.semitones ? 'correct' : ''} ${answer === i.semitones && !isCorrect ? 'wrong' : ''}`} onClick={() => submit(i.semitones)}><span>{i.short}</span><small>{i.name}</small></button>)}</div>
            {showAnswer && <div className={`feedback ${isCorrect ? 'good' : 'bad'}`}><div><strong>{isCorrect ? 'Muito bem!' : 'Quase! Continue praticando.'}</strong><span>O intervalo era {current.name}. A distância é de {current.semitones} semitom(ns). Nota inicial: {playedRoot}.</span></div><button className="text-button" onClick={() => setShowAnswer(false)}><CircleHelp size={15}/> Entendi</button></div>}
            <div className="exercise-footer"><span><RotateCcw size={14}/> Você pode ouvir novamente antes de responder.</span><button className="primary-button" onClick={nextQuestion} disabled={answer === null}>Próximo exercício <span>→</span></button></div>
          </div>
          <aside className="side-card"><div className="side-card-icon"><Brain size={20}/></div><span className="eyebrow">DICA DE ESTUDO</span><h3>Pense em função, não apenas em distância.</h3><p>Ao ouvir um intervalo, tente também imaginar sua relação com a tônica. Essa associação será útil ao identificar melodias e improvisar.</p><div className="tip-line"/><span className="tip-foot">PERCEPÇÃO RELATIVA · PRÁTICA CONSCIENTE</span></aside>
        </section>
        <footer className="footer"><span>Music Lab · Versão 0.1.0</span><span>Seus dados permanecem neste navegador.</span></footer>
      </main>
    </div>
  )
}
