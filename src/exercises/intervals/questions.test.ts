import { describe, expect, it, vi, afterEach } from 'vitest'
import { INTERVALS } from '../../music/intervals'
import { makeQuestion } from './questions'

afterEach(() => vi.restoreAllMocks())
const all = INTERVALS.map(i => i.semitones)

describe('makeQuestion', () => {
  it('mantém o registro em todos os intervalos, inclusive nos extremos do sorteio', () => {
    for (const random of [0, 0.5, 0.999999]) {
      vi.spyOn(Math, 'random').mockReturnValue(random)
      for (const s of all) for (const direction of ['up', 'down'] as const) {
        const q = makeQuestion([s], 'melodic', direction)
        const second = q.root + (direction === 'up' ? s : -s)
        expect(q.root).toBeGreaterThanOrEqual(48)
        expect(q.root).toBeLessThanOrEqual(60)
        expect(second).toBeGreaterThanOrEqual(40)
        expect(second).toBeLessThanOrEqual(72)
      }
    }
  })
  it('usa só os intervalos habilitados', () => {
    for (let i = 0; i < 50; i++) expect([3, 7]).toContain(makeQuestion([3, 7], 'melodic', 'up').semitones)
  })
  it('usa terças e quinta quando nada está habilitado', () => {
    expect([3, 4, 7]).toContain(makeQuestion([], 'melodic', 'up').semitones)
  })
  it('trata o harmônico como ascendente', () => {
    expect(makeQuestion(all, 'harmonic', 'down').direction).toBe('up')
  })
})
