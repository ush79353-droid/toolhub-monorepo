/**
 * Tie Length Calculator — height/collar/knot → approximate necktie length band.
 * Internal unit: millimeters. Recommendations are heuristics, not brand standards.
 */

export type LengthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';

export type TieKnot = 'four-in-hand' | 'half-windsor' | 'full-windsor';

export type CollarSize =
  | 'small'
  | 'average'
  | 'large'
  | 'extra-large'
  | 'custom';

export type TipPosition =
  | 'top-buckle'
  | 'middle-buckle'
  | 'bottom-buckle'
  | 'custom';

export type TieCategory =
  | 'shorter'
  | 'standard'
  | 'extra-long'
  | 'extra-extra-long';

export type EstimateMethod = 'quick' | 'measurement-based';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  m: 'm',
  in: 'in',
  ft: 'ft',
};

export const LENGTH_UNITS: readonly LengthUnit[] = [
  'mm',
  'cm',
  'm',
  'in',
  'ft',
];

export const KNOT_LABELS: Record<TieKnot, string> = {
  'four-in-hand': 'Four-in-Hand',
  'half-windsor': 'Half-Windsor',
  'full-windsor': 'Full-Windsor',
};

export const KNOTS: readonly TieKnot[] = [
  'four-in-hand',
  'half-windsor',
  'full-windsor',
];

export const COLLAR_LABELS: Record<CollarSize, string> = {
  small: 'Small (~35–37 cm)',
  average: 'Average (~38–41 cm)',
  large: 'Large (~42–44 cm)',
  'extra-large': 'Extra large (~45 cm+)',
  custom: 'Custom neck circumference',
};

export const COLLARS: readonly CollarSize[] = [
  'small',
  'average',
  'large',
  'extra-large',
  'custom',
];

export const TIP_LABELS: Record<TipPosition, string> = {
  'top-buckle': 'Top of belt buckle',
  'middle-buckle': 'Middle of belt buckle',
  'bottom-buckle': 'Bottom of belt buckle',
  custom: 'Custom offset from waistband',
};

export const TIPS: readonly TipPosition[] = [
  'top-buckle',
  'middle-buckle',
  'bottom-buckle',
  'custom',
];

export const CATEGORY_LABELS: Record<TieCategory, string> = {
  shorter: 'Shorter tie',
  standard: 'Standard tie',
  'extra-long': 'Extra-long tie',
  'extra-extra-long': 'Extra-extra-long tie',
};

/** Retail length bands (mm) — manufacturer ranges vary. */
export const CATEGORY_RANGES_MM: Record<
  TieCategory,
  { min: number; max: number }
> = {
  shorter: { min: 1350, max: 1420 },
  standard: { min: 1450, max: 1500 },
  'extra-long': { min: 1550, max: 1600 },
  'extra-extra-long': { min: 1650, max: 1700 },
};

/** Approximate mid-neck for collar categories (mm). Guidelines only. */
export const COLLAR_NECK_MM: Record<
  Exclude<CollarSize, 'custom'>,
  number
> = {
  small: 360,
  average: 395,
  large: 430,
  'extra-large': 460,
};

export interface TieLengthInput {
  height: string;
  /** Extra inches when unit is ft (e.g. 5 ft + 10 in). */
  heightInches: string;
  unit: LengthUnit;
  collarSize: CollarSize;
  customNeck: string;
  neckUnit: LengthUnit;
  knot: TieKnot;
  tipPosition: TipPosition;
  tipOffset: string;
  showAdvanced: boolean;
  collarToWaist: string;
  torsoUnit: LengthUnit;
  tieWidth: string;
  fabricThickness: 'thin' | 'medium' | 'thick';
}

export interface TieLengthResult {
  estimateMethod: EstimateMethod;
  category: TieCategory;
  recommendedMinMm: number;
  recommendedMaxMm: number;
  heightMm: number;
  neckMm: number;
  knot: TieKnot;
  tipPosition: TipPosition;
  tipOffsetMm: number;
  knotAllowanceMm: number;
  measuredEstimateMm: number | null;
  standardCompatible: boolean;
  extraLongSuggested: boolean;
  confidence: string;
  explanation: string;
  fitNotes: string[];
  warnings: string[];
  formulaSteps: string[];
}

export type TieLengthFieldErrors = {
  height?: string;
  heightInches?: string;
  customNeck?: string;
  collarToWaist?: string;
  tipOffset?: string;
  tieWidth?: string;
  form?: string;
};

export function createEmptyInput(): TieLengthInput {
  return {
    height: '175',
    heightInches: '0',
    unit: 'cm',
    collarSize: 'average',
    customNeck: '40',
    neckUnit: 'cm',
    knot: 'four-in-hand',
    tipPosition: 'middle-buckle',
    tipOffset: '0',
    showAdvanced: false,
    collarToWaist: '55',
    torsoUnit: 'cm',
    tieWidth: '8',
    fabricThickness: 'medium',
  };
}

export function createBlankInput(): TieLengthInput {
  return {
    ...createEmptyInput(),
    height: '',
    heightInches: '',
    customNeck: '',
    tipOffset: '',
    collarToWaist: '',
    tieWidth: '',
  };
}
