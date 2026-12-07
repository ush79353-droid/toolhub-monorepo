import type { BeamSize, LumberGrade, WoodSpecies } from './design-values';

export interface WoodBeamSpanInput {
  species: WoodSpecies;
  grade: LumberGrade;
  size: BeamSize;
  spanM: string;
  loadNpm: string;
  deflectionDivisor: string;
  showFactors: boolean;
}

export type WoodBeamSpanFieldErrors = Partial<
  Record<'spanM' | 'loadNpm' | 'deflectionDivisor' | 'form', string>
>;

export function createDefaultInput(): WoodBeamSpanInput {
  return {
    species: 'douglas_fir_larch',
    grade: 'select_structural',
    size: '2x8',
    spanM: '',
    loadNpm: '',
    deflectionDivisor: '360',
    showFactors: false,
  };
}

export function createEmptyInput(): WoodBeamSpanInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: WoodBeamSpanInput,
  b: WoodBeamSpanInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
