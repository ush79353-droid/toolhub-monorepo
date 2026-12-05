/**
 * Diamond Carat Calculator — estimate diamond weight (ct) from shape + mm dims.
 * Coefficients reuse Omega Carat Weight trade chart; baguette/trillion extend it.
 */

export type DiamondShape =
  | 'asscher'
  | 'baguette'
  | 'cushion'
  | 'emerald'
  | 'heart'
  | 'oval'
  | 'princess'
  | 'round'
  | 'trillion'
  | 'marquise'
  | 'pear'
  | 'radiant';

export type LengthUnit = 'mm' | 'cm' | 'in';

export type GirdleThickness =
  | 'very-thin'
  | 'thin'
  | 'medium'
  | 'slightly-thick'
  | 'thick'
  | 'very-thick'
  | 'extremely-thick';

/** Dropdown order matches the product brief. */
export const DIAMOND_SHAPES: readonly DiamondShape[] = [
  'asscher',
  'baguette',
  'cushion',
  'emerald',
  'heart',
  'oval',
  'princess',
  'round',
  'trillion',
  'marquise',
  'pear',
  'radiant',
];

export const DIAMOND_SHAPE_LABELS: Record<DiamondShape, string> = {
  asscher: 'Asscher',
  baguette: 'Baguette',
  cushion: 'Cushion',
  emerald: 'Emerald',
  heart: 'Heart',
  oval: 'Oval',
  princess: 'Princess',
  round: 'Round',
  trillion: 'Trillion',
  marquise: 'Marquise',
  pear: 'Pear',
  radiant: 'Radiant',
};

/**
 * Trade volumetric coefficients (mm³ → ct).
 * Shared with Carat Weight Calculator for overlapping shapes.
 * Baguette 0.0097 / Trillion 0.0057: same jewelry-trade L×W×D chart family
 * (rectangular baguette / triangular trillion estimators).
 */
export const SHAPE_COEFFICIENT: Record<DiamondShape, number> = {
  round: 0.0061,
  oval: 0.0062,
  princess: 0.0083,
  emerald: 0.0092,
  cushion: 0.0081,
  radiant: 0.0081,
  pear: 0.00615,
  marquise: 0.0059,
  heart: 0.0059,
  asscher: 0.008,
  baguette: 0.0097,
  trillion: 0.0057,
};

/** Girdle thickness (GT) multipliers — medium = neutral 1.0. */
export const GIRDLE_FACTOR: Record<GirdleThickness, number> = {
  'very-thin': 0.98,
  thin: 0.99,
  medium: 1,
  'slightly-thick': 1.02,
  thick: 1.04,
  'very-thick': 1.06,
  'extremely-thick': 1.08,
};

export const GIRDLE_OPTIONS: readonly {
  value: GirdleThickness;
  label: string;
}[] = [
  { value: 'very-thin', label: 'Very thin' },
  { value: 'thin', label: 'Thin' },
  { value: 'medium', label: 'Medium' },
  { value: 'slightly-thick', label: 'Slightly thick' },
  { value: 'thick', label: 'Thick' },
  { value: 'very-thick', label: 'Very thick' },
  { value: 'extremely-thick', label: 'Extremely thick' },
];

export const LENGTH_UNITS: readonly LengthUnit[] = ['mm', 'cm', 'in'];

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
};

export const GRAMS_PER_CARAT = 0.2;
export const MILLIGRAMS_PER_CARAT = 200;

export const MODEL_NOTE =
  'Estimated weight = dimensions(mm) × shape coefficient × girdle (GT) × weight correction (WC) × adjustment factor (AF). Round uses diameter² × depth × 0.0061. Coefficients match Omega Carat Weight trade chart; baguette 0.0097 and trillion 0.0057 extend that chart. Not a laboratory scale reading.';

export const DISCLAIMER =
  'This calculator provides an estimated diamond weight based on the entered dimensions and selected calculation assumptions. Actual diamond weight may vary.';

export interface DiamondCaratInput {
  shape: DiamondShape;
  diameter: string;
  length: string;
  width: string;
  depth: string;
  unit: LengthUnit;
  girdle: GirdleThickness;
  /** Weight correction factor (WC) — multiplier, default 1. */
  weightCorrection: string;
  /** Adjustment factor (AF) — multiplier, default 1. */
  adjustmentFactor: string;
  adjustmentsOpen: boolean;
}

export interface DiamondCaratResult {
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

export type DiamondCaratFieldErrors = {
  form?: string;
  diameter?: string;
  length?: string;
  width?: string;
  depth?: string;
  weightCorrection?: string;
  adjustmentFactor?: string;
};

export function createEmptyInput(): DiamondCaratInput {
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

export function createBlankInput(): DiamondCaratInput {
  return createEmptyInput();
}

export function shapeUsesDiameter(shape: DiamondShape): boolean {
  return shape === 'round';
}
