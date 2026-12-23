import { AudioLines, BookOpen, ChartNoAxesColumnIncreasing, Music2, Sparkles, Target } from 'lucide-react'

import type { TrainingModule } from './modules/defineModule'

export default function Sidebar({ view, modules, onChange }: { view: string; modules: TrainingModule[]; onChange: (view: string) => void }) {
  return (
    <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Music2 size={21}/></div><div><strong>Musician Lab</strong><span>Treinamento musical</span></div></div>
        <div className="side-label">APRENDIZADO</div>
        <nav>
          {modules.map(({ id, title, icon: Icon }) => <button key={id} className={`nav-item ${view === id ? 'active' : 'muted'}`} onClick={() => onChange(id)} aria-label={title}><Icon size={18}/> {title}</button>)}
          <button className={`nav-item ${view === 'progress' ? 'active' : 'muted'}`} onClick={() => onChange('progress')} aria-label="Progresso"><ChartNoAxesColumnIncreasing size={18}/> Progresso</button>
          <a className="nav-item muted"><Target size={18}/> Fretboard <small>Em breve</small></a>
          <a className="nav-item muted"><AudioLines size={18}/> Transcription <small>Em breve</small></a>
          <a className="nav-item muted"><Sparkles size={18}/> Improvisation <small>Em breve</small></a>
          <a className="nav-item muted"><BookOpen size={18}/> Music Theory <small>Em breve</small></a>
        </nav>
        <div className="sidebar-bottom"><div className="avatar">ML</div><div><strong>Prática pessoal</strong><span>Perfil local</span></div></div>
      </aside>
  )
}
