/** Mortality rate modes: crude/specific, infant, maternal, proportionate. */

export type MortalityMode = 'crude' | 'infant' | 'maternal' | 'proportionate';

export type ScaleK = '100' | '1000' | '10000' | '100000' | '1000000';

export interface MortalityRateInput {
  mode: MortalityMode;
  numeratorRaw: string;
  denominatorRaw: string;
  scaleK: ScaleK;
}

export interface MortalityRateResult {
  mode: MortalityMode;
  value: number | null;
  unitLabel: string;
  unavailableReason: string | null;
  formulaNote: string;
  disclaimer: string;
}

export type MortalityRateFieldErrors = {
  numeratorRaw?: string;
  denominatorRaw?: string;
};

export function createDefaultInput(): MortalityRateInput {
  return {
    mode: 'crude',
    numeratorRaw: '',
    denominatorRaw: '',
    scaleK: '100000',
  };
}

export function createEmptyInput(): MortalityRateInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: MortalityRateInput,
  b: MortalityRateInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
