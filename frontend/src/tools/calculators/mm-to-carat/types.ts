/**
 * mm to carat conversion — estimate diamond weight (ct) from mm dimensions.
 * Coefficients reuse Omega Diamond Carat / Carat Weight trade chart.
 */

export type {
  DiamondShape,
  LengthUnit,
  GirdleThickness,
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

/** Dropdown order matches the mm-to-carat product brief (Round first). */
export const DIAMOND_SHAPES: readonly DiamondShape[] = [
  'round',
  'oval',
  'princess',
  'cushion',
  'emerald',
  'asscher',
  'radiant',
  'pear',
  'marquise',
  'heart',
  'baguette',
  'trillion',
];

export const MODEL_NOTE =
  'Estimated weight = dimensions(mm) × shape coefficient × girdle thickness × shape/weight correction. Round uses diameter² × depth × 0.0061. Coefficients match Omega Diamond Carat / Carat Weight trade charts. Not a laboratory scale reading.';

export const DISCLAIMER =
  'This calculator provides an estimated diamond weight based on the entered dimensions and selected shape. Actual diamond weight may vary due to cut proportions, girdle thickness, and other physical characteristics.';

export interface MmToCaratInput {
  shape: DiamondShape;
  diameter: string;
  length: string;
  width: string;
  depth: string;
  unit: LengthUnit;
  girdle: GirdleThickness;
  /** Shape / weight correction multiplier — default 1. */
  shapeCorrection: string;
  adjustmentsOpen: boolean;
}

export interface MmToCaratResult {
  shape: DiamondShape;
  shapeLabel: string;
  diameterMm: number | null;
  lengthMm: number | null;
  widthMm: number | null;
  depthMm: number;
  coefficient: number;
  girdleFactor: number;
  shapeCorrection: number;
  carats: number;
  grams: number;
  milligrams: number;
  caratLabel: string;
  gramLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type MmToCaratFieldErrors = {
  form?: string;
  diameter?: string;
  length?: string;
  width?: string;
  depth?: string;
  shapeCorrection?: string;
};

export function createEmptyInput(): MmToCaratInput {
  return {
    shape: 'round',
    diameter: '',
    length: '',
    width: '',
    depth: '',
    unit: 'mm',
    girdle: 'medium',
    shapeCorrection: '1',
    adjustmentsOpen: false,
  };
}

export function createBlankInput(): MmToCaratInput {
  return createEmptyInput();
}
