/** Circular-segment arch length from chord (base) and rise. */

export type LengthUnit = 'cm' | 'm' | 'mm' | 'ft' | 'in';

export interface ArchInput {
  base: string;
  rise: string;
  lengthUnit: LengthUnit;
}

export interface ArchResult {
  radius: number;
  centralAngleRad: number;
  centralAngleDeg: number;
  arcLength: number;
  formattedRadius: string;
  formattedArcLength: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ArchFieldErrors = {
  form?: string;
  base?: string;
  rise?: string;
};

export function createDefaultInput(): ArchInput {
  return { base: '', rise: '', lengthUnit: 'cm' };
}

export function createEmptyInput(): ArchInput {
  return createDefaultInput();
}

export function inputsEqual(a: ArchInput, b: ArchInput): boolean {
  return (
    a.base === b.base && a.rise === b.rise && a.lengthUnit === b.lengthUnit
  );
}
