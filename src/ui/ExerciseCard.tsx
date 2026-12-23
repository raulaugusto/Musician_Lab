import { Brain, CircleHelp, Play, RotateCcw } from 'lucide-react'
import type { Exercise } from '../exercises/types'
import type { useExerciseSession } from '../session/useExerciseSession'

type Props<S, Q, A> = {
  exercise: Exercise<S, Q, A>
  session: ReturnType<typeof useExerciseSession<S, Q, A>>
  text: { kind: string; title: string; description: string; listen: string }
}

export default function ExerciseCard<S, Q, A extends string | number>({ exercise, session, text }: Props<S, Q, A>) {
  const { settings, question, answer, result, showFeedback, loading, audioError, next, submit, replay, dismissFeedback } = session
  const choices = exercise.choices(settings)
  return (
    <section className="exercise-layout">
          <div className="exercise-card">
            <div className="exercise-top"><div><span className="eyebrow">{text.kind}</span><h3>{text.title}</h3></div><span className="level-pill">AVANÇADO</span></div>
            <p className="exercise-desc">{text.description}</p>
            <div className="listen-area"><div className="sound-visual"><span/><span/><span/><span/><span/><span/><span/></div><div className="listen-copy"><strong aria-live="polite">{loading ? 'Carregando amostras…' : 'Pronto para ouvir?'}</strong><span>{text.listen}</span></div><button className="play-button" onClick={replay} disabled={loading} aria-label="Ouvir"><Play size={21} fill="currentColor"/></button></div>
            {audioError && <div className="feedback bad" role="alert"><span>{audioError}</span></div>}
            <div className="answer-header"><strong>Selecione sua resposta</strong><span>{choices.length} possibilidades</span></div>
            <div className="answers-grid">{choices.map(c => <button key={c.value} disabled={result !== null} className={`answer-option ${result?.expected === c.value ? 'correct' : ''} ${answer === c.value && !result?.correct ? 'wrong' : ''}`} onClick={() => submit(c.value)}><span>{c.label}</span><small>{c.detail}</small></button>)}</div>
            {showFeedback && <div className={`feedback ${result?.correct ? 'good' : 'bad'}`}><div><strong>{result?.correct ? 'Muito bem!' : 'Quase! Continue praticando.'}</strong><span>{exercise.describe(question)}</span></div><button className="text-button" onClick={dismissFeedback}><CircleHelp size={15}/> Entendi</button></div>}
            <div className="exercise-footer"><span><RotateCcw size={14}/> Você pode ouvir novamente antes de responder.</span><button className="primary-button" onClick={() => next()} disabled={result === null}>Próximo exercício <span>→</span></button></div>
          </div>
          <aside className="side-card"><div className="side-card-icon"><Brain size={20}/></div><span className="eyebrow">DICA DE ESTUDO</span><h3>Pense em função, não apenas em distância.</h3><p>Ao ouvir, tente também imaginar a relação de cada som com a tônica. Essa associação será útil ao identificar melodias e improvisar.</p><div className="tip-line"/><span className="tip-foot">PERCEPÇÃO RELATIVA · PRÁTICA CONSCIENTE</span></aside>
        </section>
  )
}
