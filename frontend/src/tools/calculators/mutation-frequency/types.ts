export interface MutationFrequencyInput {
  mutants: string;
  cellCulture: string;
}

export interface MutationFrequencyResult {
  mutationFrequency: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type MutationFrequencyFieldErrors = Partial<
  Record<keyof MutationFrequencyInput | 'form', string>
>;

export function createDefaultInput(): MutationFrequencyInput {
  return { mutants: '', cellCulture: '' };
}

export function createEmptyInput(): MutationFrequencyInput {
  return createDefaultInput();
}
