export interface SagInput {
  radiusM: string;
  diameterM: string;
  sagM: string;
}

export interface SagResult {
  radiusM: number;
  diameterM: number;
  sagM: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SagFieldErrors = Partial<Record<keyof SagInput | 'form', string>>;

export function createDefaultInput(): SagInput {
  return { radiusM: '', diameterM: '', sagM: '' };
}

export function createEmptyInput(): SagInput {
  return createDefaultInput();
}

export function inputsEqual(a: SagInput, b: SagInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
