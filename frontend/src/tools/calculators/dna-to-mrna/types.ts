export type DnaMrnaDirection = 'dna_to_mrna' | 'mrna_to_dna';

export interface DnaToMrnaInput {
  direction: DnaMrnaDirection;
  sequence: string;
}

export interface DnaToMrnaResult {
  cleanedInput: string;
  dnaSequence: string;
  mrnaSequence: string;
  protein: string;
  invalidChars: string[];
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DnaToMrnaFieldErrors = Partial<
  Record<keyof DnaToMrnaInput | 'form', string>
>;

export function createDefaultInput(): DnaToMrnaInput {
  return {
    direction: 'dna_to_mrna',
    sequence: '',
  };
}

export function createEmptyInput(): DnaToMrnaInput {
  return createDefaultInput();
}
