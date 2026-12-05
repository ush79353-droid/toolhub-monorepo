/**
 * Carat Weight Calculator — estimate diamond weight from shape + dimensions.
 * Educational approximation only—not a laboratory weigh-in.
 */

export type DiamondShape =
  | 'round'
  | 'oval'
  | 'princess'
  | 'emerald'
  | 'cushion'
  | 'radiant'
  | 'pear'
  | 'marquise'
  | 'heart'
  | 'asscher';

export type LengthUnit = 'mm' | 'cm' | 'in';

export type GirdleThickness =
  | 'very-thin'
  | 'thin'
  | 'medium'
  | 'slightly-thick'
  | 'thick'
  | 'very-thick'
  | 'extremely-thick';

export type CuletSize =
  | 'none'
  | 'very-small'
  | 'small'
  | 'medium'
  | 'large'
  | 'very-large';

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

export const DIAMOND_SHAPE_LABELS: Record<DiamondShape, string> = {
  round: 'Round',
  oval: 'Oval',
  princess: 'Princess',
  emerald: 'Emerald',
  cushion: 'Cushion',
  radiant: 'Radiant',
  pear: 'Pear',
  marquise: 'Marquise',
  heart: 'Heart',
  asscher: 'Asscher',
};

export const LENGTH_UNITS: readonly LengthUnit[] = ['mm', 'cm', 'in'];

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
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

export const CULET_OPTIONS: readonly { value: CuletSize; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'very-small', label: 'Very small' },
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
  { value: 'very-large', label: 'Very large' },
];

/** Trade-chart style volumetric coefficients (mm³ → ct). */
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
};

export const GIRDLE_FACTOR: Record<GirdleThickness, number> = {
  'very-thin': 0.98,
  thin: 0.99,
  medium: 1,
  'slightly-thick': 1.02,
  thick: 1.04,
  'very-thick': 1.06,
  'extremely-thick': 1.08,
};

export const CULET_FACTOR: Record<CuletSize, number> = {
  none: 1,
  'very-small': 1,
  small: 1.01,
  medium: 1.02,
  large: 1.03,
  'very-large': 1.04,
};

export const GRAMS_PER_CARAT = 0.2;
export const MILLIGRAMS_PER_CARAT = 200;

export const MODEL_NOTE =
  'Estimated weight uses trade volumetric formulas (mm dimensions × shape coefficient × girdle/culet/correction factors). Not a laboratory scale reading—actual cut proportions vary.';

export const DISCLAIMER =
  'Educational estimate only. Appraised or laboratory weight can differ. Not jewelry appraisal or sales advice.';

export interface CaratWeightInput {
  shape: DiamondShape;
  diameter: string;
  length: string;
  width: string;
  depth: string;
  unit: LengthUnit;
  girdle: GirdleThickness;
  culet: CuletSize;
  correctionFactor: string;
  adjustmentsOpen: boolean;
}

export interface CaratWeightResult {
  shape: DiamondShape;
  shapeLabel: string;
  diameterMm: number | null;
  lengthMm: number | null;
  widthMm: number | null;
  depthMm: number;
  coefficient: number;
  girdleFactor: number;
  culetFactor: number;
  correctionFactor: number;
  carats: number;
  grams: number;
  milligrams: number;
  caratLabel: string;
  gramLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type CaratWeightFieldErrors = {
  form?: string;
  diameter?: string;
  length?: string;
  width?: string;
  depth?: string;
  correctionFactor?: string;
};

export function createEmptyInput(): CaratWeightInput {
  return {
    shape: 'round',
    diameter: '',
    length: '',
    width: '',
    depth: '',
    unit: 'mm',
    girdle: 'medium',
    culet: 'none',
    correctionFactor: '1',
    adjustmentsOpen: false,
  };
}

export function createBlankInput(): CaratWeightInput {
  return createEmptyInput();
}

export function shapeUsesDiameter(shape: DiamondShape): boolean {
  return shape === 'round';
}
