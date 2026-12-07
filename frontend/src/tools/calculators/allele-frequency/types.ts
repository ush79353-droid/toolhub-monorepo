export type DiseaseFrequencyMode = 'proportion' | 'percentage';

export interface AlleleFrequencyInput {
  mode: DiseaseFrequencyMode;
  /** Denominator N for “1 in N”, or percent when mode is percentage. */
  occurrence: string;
}

export interface AlleleFrequencyResult {
  diseaseFrequency: number;
  p: number;
  q: number;
  pSquared: number;
  twoPq: number;
  qSquared: number;
  carrierOneIn: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AlleleFrequencyFieldErrors = Partial<
  Record<keyof AlleleFrequencyInput | 'form', string>
>;

export function createDefaultInput(): AlleleFrequencyInput {
  return {
    mode: 'proportion',
    occurrence: '',
  };
}

export function createEmptyInput(): AlleleFrequencyInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: AlleleFrequencyInput,
  b: AlleleFrequencyInput,
): boolean {
  return a.mode === b.mode && a.occurrence === b.occurrence;
}
