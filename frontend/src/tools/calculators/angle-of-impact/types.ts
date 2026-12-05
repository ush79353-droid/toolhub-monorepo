/**
 * Angle of Impact Calculator — α = arcsin(width / length) in degrees.
 * Educational bloodstain geometry only — not crime-scene reconstruction.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in';

export const LENGTH_UNITS: readonly LengthUnit[] = ['mm', 'cm', 'm', 'in'];

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
};

/** Millimeters per unit for compatible conversion before the ratio. */
export const MM_PER: Record<LengthUnit, number> = {
  mm: 1,
  cm: 10,
  m: 1000,
  in: 25.4,
};

export const MODEL_NOTE =
  'α = arcsin(w / l) with w ≤ l. Length and width are converted to a common unit before the ratio, so the angle is unit-invariant. Assumes a measurable elliptical stain on a flat surface—not a full trajectory or origin reconstruction.';

export const DISCLAIMER =
  'Educational forensic mathematics only. Not proof of impact trajectory, source location, or crime-scene reconstruction. Irregular or distorted stains may be unreliable.';

export const GUIDANCE_NOTE =
  'Enter the elliptical stain’s length (l) and width (w) in the same unit family. Width must not exceed length. The calculator returns the estimated impact angle in degrees.';

export interface AngleOfImpactInput {
  length: string;
  width: string;
  lengthUnit: LengthUnit;
  widthUnit: LengthUnit;
}

export interface AngleOfImpactResult {
  length: number;
  width: number;
  lengthUnit: LengthUnit;
  widthUnit: LengthUnit;
  /** Length converted to mm (internal common unit). */
  lengthMm: number;
  widthMm: number;
  ratio: number;
  angleDegrees: number;
  angleLabel: string;
  ratioLabel: string;
  formulaSteps: string[];
  interpretation: string;
  modelNote: string;
  disclaimer: string;
}

export type AngleOfImpactFieldErrors = {
  form?: string;
  length?: string;
  width?: string;
};

export function createEmptyInput(): AngleOfImpactInput {
  return {
    length: '10',
    width: '5',
    lengthUnit: 'cm',
    widthUnit: 'cm',
  };
}

export function createBlankInput(): AngleOfImpactInput {
  return {
    length: '',
    width: '',
    lengthUnit: 'cm',
    widthUnit: 'cm',
  };
}
