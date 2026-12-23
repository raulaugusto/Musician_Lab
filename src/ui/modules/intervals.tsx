import { Headphones } from 'lucide-react'
import { intervalExercise } from '../../exercises/intervals/exercise'
import { INTERVALS } from '../../music/intervals'
import Segmented from '../Segmented'
import { defineModule } from './defineModule'

export const intervalModule = defineModule({
  exercise: intervalExercise,
  title: 'Intervalos',
  icon: Headphones,
  text: ({ mode, direction }) => ({
    kind: 'EXERCÍCIO 01 · INTERVALOS',
    title: 'Qual intervalo você ouviu?',
    description: 'Ouça as duas notas e identifique a distância entre elas.',
    listen: mode === 'harmonic' ? 'Duas notas simultâneas' : `Duas notas em sequência · ${direction === 'up' ? 'ascendente' : 'descendente'}`,
  }),
  noun: 'Intervalos',
  items: INTERVALS.map(i => ({ value: i.semitones, label: i.short })),
  options: (draft, change) => <>
    <Segmented title="Tipo de exercício" hint="Como as notas serão apresentadas" value={draft.mode} options={[['melodic', 'Melódico'], ['harmonic', 'Harmônico']]} onChange={mode => change({ mode })}/>
    {draft.mode === 'melodic' && <Segmented title="Direção" hint="Sentido do segundo som" value={draft.direction} options={[['up', 'Ascendente'], ['down', 'Descendente']]} onChange={direction => change({ direction })}/>}
  </>,
})
