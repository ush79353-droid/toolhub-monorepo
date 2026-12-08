export type LigationRatio = 1 | 2 | 3 | 5 | 7;

export interface LigationInput {
  insertLengthKb: string;
  vectorLengthKb: string;
  vectorMassNg: string;
  ratio: LigationRatio;
}

export interface LigationResult {
  insertMassNg: number;
  ratio: LigationRatio;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LigationFieldErrors = Partial<
  Record<
    'form' | 'insertLengthKb' | 'vectorLengthKb' | 'vectorMassNg',
    string
  >
>;

export const LIGATION_RATIOS: readonly LigationRatio[] = [1, 2, 3, 5, 7];

export function createDefaultInput(): LigationInput {
  return {
    insertLengthKb: '1',
    vectorLengthKb: '3',
    vectorMassNg: '50',
    ratio: 3,
  };
}

export function createEmptyInput(): LigationInput {
  return {
    insertLengthKb: '',
    vectorLengthKb: '',
    vectorMassNg: '',
    ratio: 3,
  };
}
