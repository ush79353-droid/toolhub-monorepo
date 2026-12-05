/**
 * Diamond Weight Calculator — estimate carat weight from shape + dimensions.
 * Coefficients and formulas reuse Omega Diamond Carat trade chart (verified).
 */

export type {
  DiamondShape,
  GirdleThickness,
  LengthUnit,
} from '../diamond-carat/types';

export {
  DIAMOND_SHAPE_LABELS,
  GIRDLE_FACTOR,
  GIRDLE_OPTIONS,
  GRAMS_PER_CARAT,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  MILLIGRAMS_PER_CARAT,
  SHAPE_COEFFICIENT,
  shapeUsesDiameter,
} from '../diamond-carat/types';

import type {
  DiamondShape,
  GirdleThickness,
  LengthUnit,
} from '../diamond-carat/types';

/** Brief order: Round → Asscher (ten shapes; no baguette/trillion). */
export const DIAMOND_SHAPES: readonly DiamondShape[] = [
  'round',
  'oval',
  'princess',
  'emerald',
  'cushion',
  'radiant',
  'pear',
  'marquise',
  'heart',
  'asscher',
];

export const MODEL_NOTE =
  'Estimated weight = dimensions(mm) × shape coefficient × girdle (GT) × weight correction (WC) × adjustment factor (AF). Round uses diameter² × depth × 0.0061. Coefficients match Omega Diamond Carat / Carat Weight trade charts. Not a laboratory scale reading.';

export const DISCLAIMER =
  'Estimated weight is based on the selected diamond shape, dimensions, and adjustment factors. Actual diamond weight may vary due to cut proportions, girdle thickness, culet, and other physical characteristics.';

export const GUIDANCE_NOTE =
  'Select a shape, enter dimensions in mm/cm/in, then optionally tune girdle and correction factors. Results are estimates—not certified weights.';

export interface DiamondWeightInput {
  shape: DiamondShape;
  diameter: string;
  length: string;
  width: string;
  depth: string;
  unit: LengthUnit;
  girdle: GirdleThickness;
  weightCorrection: string;
  adjustmentFactor: string;
  adjustmentsOpen: boolean;
}

export interface DiamondWeightResult {
  shape: DiamondShape;
  shapeLabel: string;
  diameterMm: number | null;
  lengthMm: number | null;
  widthMm: number | null;
  depthMm: number;
  coefficient: number;
  girdleFactor: number;
  weightCorrection: number;
  adjustmentFactor: number;
  carats: number;
  grams: number;
  milligrams: number;
  caratLabel: string;
  gramLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type DiamondWeightFieldErrors = {
  form?: string;
  diameter?: string;
  length?: string;
  width?: string;
  depth?: string;
  weightCorrection?: string;
  adjustmentFactor?: string;
};

export function createEmptyInput(): DiamondWeightInput {
  return {
    shape: 'round',
    diameter: '6.5',
    length: '',
    width: '',
    depth: '3.9',
    unit: 'mm',
    girdle: 'medium',
    weightCorrection: '1',
    adjustmentFactor: '1',
    adjustmentsOpen: false,
  };
}

export function createBlankInput(): DiamondWeightInput {
  return {
    shape: 'round',
    diameter: '',
    length: '',
    width: '',
    depth: '',
    unit: 'mm',
    girdle: 'medium',
    weightCorrection: '1',
    adjustmentFactor: '1',
    adjustmentsOpen: false,
  };
}
