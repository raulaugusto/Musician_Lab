import { Layers } from 'lucide-react'
import { chordExercise } from '../../exercises/chords/exercise'
import { CHORDS } from '../../music/chords'
import Segmented from '../Segmented'
import { defineModule } from './defineModule'

export const chordModule = defineModule({
  exercise: chordExercise,
  title: 'Acordes',
  icon: Layers,
  text: ({ style }) => ({
    kind: 'EXERCÍCIO 02 · ACORDES',
    title: 'Qual acorde você ouviu?',
    description: 'Identifique a qualidade do acorde, em posição fundamental.',
    listen: style === 'block' ? 'Notas simultâneas' : 'Arpejo ascendente',
  }),
  noun: 'Acordes',
  items: CHORDS.map(c => ({ value: c.id, label: c.short })),
  options: (draft, change) =>
    <Segmented title="Apresentação" hint="Notas juntas ou em sequência" value={draft.style} options={[['block', 'Bloco'], ['arpeggio', 'Arpejo']]} onChange={style => change({ style })}/>,
})
