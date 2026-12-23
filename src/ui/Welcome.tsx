import { AudioLines, Sparkles } from 'lucide-react'

export default function Welcome() {
  return (
    <section className="welcome"><div><div className="welcome-tag"><Sparkles size={14}/> TREINO DE PERCEPÇÃO</div><h2>Treine seu ouvido.<br/><em>Entenda a música.</em></h2><p>Reconheça relações sonoras e transforme percepção em vocabulário musical.</p></div><div className="welcome-art"><div className="orb orb-one"/><div className="orb orb-two"/><AudioLines size={78} strokeWidth={1.1}/><span>LISTEN · IDENTIFY · PLAY</span></div></section>
  )
}
