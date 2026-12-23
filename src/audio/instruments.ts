export type Timbre = 'piano' | 'guitar'

// Notas gravadas (nomes dos arquivos em public/samples). "s" significa sustenido.
// O Sampler transpõe as notas intermediárias.
export const INSTRUMENTS: Record<Timbre, { notes: string[]; volume: number }> = {
  piano: { notes: ['C2','Ds2','Fs2','A2','C3','Ds3','Fs3','A3','C4','Ds4','Fs4','A4','C5'], volume: -4 },
  guitar: { notes: ['E2','Fs2','A2','C3','Ds3','Fs3','A3','C4','Ds4','Fs4','A4','C5'], volume: -4 },
}
