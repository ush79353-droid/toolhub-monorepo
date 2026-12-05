export type GlDriver = 'inputs' | 'gl';

export interface GlycemicLoadInput {
  gi: string;
  carbsGrams: string;
  gl: string;
  driver: GlDriver;
}

export type GlBand = 'low' | 'medium' | 'high';

export interface GlycemicLoadResult {
  gi: number;
  carbsGrams: number;
  gl: number;
  band: GlBand;
  bandLabel: string;
  formattedGl: string;
  disclaimer: string;
}

export type GlycemicLoadFieldErrors = {
  form?: string;
  gi?: string;
  carbsGrams?: string;
  gl?: string;
};

export function createDefaultInput(): GlycemicLoadInput {
  return { gi: '', carbsGrams: '', gl: '', driver: 'inputs' };
}

export function createEmptyInput(): GlycemicLoadInput {
  return createDefaultInput();
}

export function inputsEqual(a: GlycemicLoadInput, b: GlycemicLoadInput): boolean {
  return (
    a.gi === b.gi &&
    a.carbsGrams === b.carbsGrams &&
    a.gl === b.gl &&
    a.driver === b.driver
  );
}
