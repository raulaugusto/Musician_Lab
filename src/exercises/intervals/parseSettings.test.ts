import { expect, it } from 'vitest'
import { intervalExercise as ex } from './exercise'

it('aceita configurações válidas', () => {
  const saved = { enabled: [3, 7], mode: 'harmonic', direction: 'down' }
  expect(ex.parseSettings(saved)).toEqual(saved)
})
it('volta ao padrão quando o que foi salvo é inválido', () => {
  for (const bad of [null, 'x', {}, { enabled: [], mode: 'outro', direction: 1 }, { enabled: [99] }]) {
    expect(ex.parseSettings(bad)).toEqual(ex.defaultSettings)
  }
})
