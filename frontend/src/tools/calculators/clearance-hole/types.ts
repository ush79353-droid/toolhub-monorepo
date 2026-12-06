/** Clearance hole from ASME B18.2.8 chart or Omni average formula. */

export type FitClass = 'close' | 'normal' | 'loose';
export type LengthUnit = 'mm' | 'in';

export type MetricScrewSize =
  | 'M1.6'
  | 'M2'
  | 'M2.5'
  | 'M3'
  | 'M4'
  | 'M5'
  | 'M6'
  | 'M8'
  | 'M10'
  | 'custom';

export interface ClearanceHoleInput {
  screwSize: MetricScrewSize;
  customDiameter: string;
  headDiameter: string;
  fitClass: FitClass;
  unit: LengthUnit;
}

export interface ClearanceHoleResult {
  clearanceMm: number;
  method: 'asme-chart' | 'average-formula';
  fitClass: FitClass;
  fastenerMm: number;
  headMm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ClearanceHoleFieldErrors = {
  form?: string;
  customDiameter?: string;
  headDiameter?: string;
};

export function createDefaultInput(): ClearanceHoleInput {
  return {
    screwSize: 'M3',
    customDiameter: '',
    headDiameter: '6',
    fitClass: 'normal',
    unit: 'mm',
  };
}

export function createEmptyInput(): ClearanceHoleInput {
  return {
    screwSize: 'custom',
    customDiameter: '',
    headDiameter: '',
    fitClass: 'normal',
    unit: 'mm',
  };
}

export function inputsEqual(
  a: ClearanceHoleInput,
  b: ClearanceHoleInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
