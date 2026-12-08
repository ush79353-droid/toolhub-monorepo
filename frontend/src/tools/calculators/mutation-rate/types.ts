export type MutationRateMethod =
  | 'phenotypic'
  | 'genomic'
  | 'fluctuation';

export interface MutationRateInput {
  method: MutationRateMethod;
  mutantOffsprings: string;
  totalOffsprings: string;
  mutants: string;
  generations: string;
  sequenceSize: string;
  zeroMutants: string;
  totalCells: string;
}

export interface MutationRateResult {
  method: MutationRateMethod;
  mutationRate: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MutationRateFieldErrors = Partial<
  Record<keyof MutationRateInput | 'form', string>
>;

export function createDefaultInput(): MutationRateInput {
  return {
    method: 'phenotypic',
    mutantOffsprings: '',
    totalOffsprings: '',
    mutants: '',
    generations: '',
    sequenceSize: '',
    zeroMutants: '',
    totalCells: '',
  };
}

export function createEmptyInput(): MutationRateInput {
  return createDefaultInput();
}
