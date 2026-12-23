import { Brain, CircleHelp, Play, RotateCcw } from 'lucide-react'
import { intervalExercise, type IntervalSettings } from '../exercises/intervals/exercise'
import type { Question } from '../exercises/intervals/questions'
import type { useExerciseSession } from '../session/useExerciseSession'

export default function ExerciseCard({ session }: { session: ReturnType<typeof useExerciseSession<IntervalSettings, Question, number>> }) {
  const { settings, question, answer, result, showFeedback, loading, audioError, next, submit, replay, dismissFeedback } = session
  const { mode, direction } = settings
  return (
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
  )
}
