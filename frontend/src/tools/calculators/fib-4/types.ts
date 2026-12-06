export type EnzymeUnit = 'U/L' | 'IU/L';
/** Platelet count unit. 10³/µL ≡ /mm³ ≡ ×10⁹/L numerically. */
export type PlateletUnit = '10^3/µL' | '/mm³' | '×10^9/L';

export interface Fib4Input {
  ageYears: string;
  ast: string;
  alt: string;
  enzymeUnit: EnzymeUnit;
  platelets: string;
  plateletUnit: PlateletUnit;
}

export interface Fib4Result {
  fib4: number;
  apri: number;
  formattedFib4: string;
  formattedApri: string;
  ageOutsidePeakWindow: boolean;
  disclaimer: string;
}

export type Fib4FieldErrors = {
  form?: string;
  ageYears?: string;
  ast?: string;
  alt?: string;
  platelets?: string;
};

export function createDefaultInput(): Fib4Input {
  return {
    ageYears: '',
    ast: '',
    alt: '',
    enzymeUnit: 'U/L',
    platelets: '',
    plateletUnit: '10^3/µL',
  };
}

export function createEmptyInput(): Fib4Input {
  return createDefaultInput();
}

export function inputsEqual(a: Fib4Input, b: Fib4Input): boolean {
  return (
    a.ageYears === b.ageYears &&
    a.ast === b.ast &&
    a.alt === b.alt &&
    a.enzymeUnit === b.enzymeUnit &&
    a.platelets === b.platelets &&
    a.plateletUnit === b.plateletUnit
  );
}
