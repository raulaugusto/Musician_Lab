import { Brain, ChartNoAxesColumnIncreasing, Trophy } from 'lucide-react'
import type { Stats } from '../session/session'

export default function SessionStats({ stats }: { stats: Stats }) {
  const accuracy = stats.total ? Math.round(stats.correct / stats.total * 100) : 0
  return (
    <section className="stats-grid">
          <div className="stat-card"><div className="stat-icon purple"><ChartNoAxesColumnIncreasing size={18}/></div><span>Precisão</span><strong>{accuracy}%</strong><small>{stats.correct} de {stats.total} acertos</small></div>
          <div className="stat-card"><div className="stat-icon blue"><Trophy size={18}/></div><span>Sequência atual</span><strong>{stats.streak}</strong><small>respostas corretas seguidas</small></div>
          <div className="stat-card"><div className="stat-icon amber"><Brain size={18}/></div><span>Questões respondidas</span><strong>{stats.total}</strong><small>nesta sessão</small></div>
        </section>
  )
}
