/** Baluster count for a railing run. */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';

export interface BalusterInput {
  railingLength: string;
  railingUnit: LengthUnit;
  postCount: string;
  postWidth: string;
  postUnit: LengthUnit;
  balusterWidth: string;
  balusterUnit: LengthUnit;
  spacing: string;
  spacingUnit: LengthUnit;
}

export interface BalusterResult {
  clearLengthM: number;
  unitPitchM: number;
  balustersNeeded: number;
  spacingWarning: string | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BalusterFieldErrors = {
  form?: string;
  railingLength?: string;
  postCount?: string;
  postWidth?: string;
  balusterWidth?: string;
  spacing?: string;
};

export function createDefaultInput(): BalusterInput {
  return {
    railingLength: '',
    railingUnit: 'm',
    postCount: '',
    postWidth: '',
    postUnit: 'cm',
    balusterWidth: '',
    balusterUnit: 'cm',
    spacing: '',
    spacingUnit: 'cm',
  };
}

export function createEmptyInput(): BalusterInput {
  return createDefaultInput();
}

export function inputsEqual(a: BalusterInput, b: BalusterInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
