/** Serum–ascites albumin gradient (SAAG). */

export type AlbuminUnit = 'g/dL' | 'g/L';

export type SaagBand = 'high' | 'low';

export interface SaagInput {
  serumAlbumin: string;
  asciticAlbumin: string;
  unit: AlbuminUnit;
}

export interface SaagResult {
  saagGPerDl: number;
  formattedSaag: string;
  unit: AlbuminUnit;
  band: SaagBand;
  bandLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SaagFieldErrors = {
  form?: string;
  serumAlbumin?: string;
  asciticAlbumin?: string;
};

export function createDefaultInput(): SaagInput {
  return {
    serumAlbumin: '',
    asciticAlbumin: '',
    unit: 'g/dL',
  };
}

export function createEmptyInput(): SaagInput {
  return createDefaultInput();
}

export function inputsEqual(a: SaagInput, b: SaagInput): boolean {
  return (
    a.serumAlbumin === b.serumAlbumin &&
    a.asciticAlbumin === b.asciticAlbumin &&
    a.unit === b.unit
  );
}
