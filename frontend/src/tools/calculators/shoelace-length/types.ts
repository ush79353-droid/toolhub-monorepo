/**
 * Shoelace Length Calculator — geometric lace-path estimates.
 * L_total = L_path + F. Internal units: millimeters.
 */

export type LengthUnit = 'mm' | 'cm' | 'in' | 'ft';

export type LacingPattern =
  | 'criss-cross'
  | 'straight-bar'
  | 'ladder'
  | 'over-under';

export const LENGTH_UNIT_LABELS: Record<LengthUnit, string> = {
  mm: 'mm',
  cm: 'cm',
  in: 'in',
  ft: 'ft',
};

export const LENGTH_UNITS: readonly LengthUnit[] = ['mm', 'cm', 'in', 'ft'];

export const LACING_PATTERN_LABELS: Record<LacingPattern, string> = {
  'criss-cross': 'Basic criss-cross',
  'straight-bar': 'Straight bar',
  ladder: 'Ladder',
  'over-under': 'Over-under',
};

export const LACING_PATTERNS: readonly LacingPattern[] = [
  'criss-cross',
  'straight-bar',
  'ladder',
  'over-under',
];

/** Common commercial lace lengths (cm). Recommend smallest ≥ estimate. */
export const STANDARD_LACE_LENGTHS_CM: readonly number[] = [
  45, 60, 75, 90, 100, 110, 120, 140, 150, 160, 180, 200, 220, 240,
];

export interface LacePoint {
  x: number;
  y: number;
  /** Eyelet index 0..N-1; column L|R when on an eyelet. */
  eyelet?: { side: 'L' | 'R'; index: number };
}

export interface LaceSegment {
  start: LacePoint;
  end: LacePoint;
  type: 'horizontal' | 'vertical' | 'diagonal';
}

export interface ShoelaceInput {
  pattern: LacingPattern;
  eyeletPairs: string;
  horizontalSpacing: string;
  verticalSpacing: string;
  freeEndLength: string;
  unit: LengthUnit;
  /** Optional extra path allowance (mm equivalent via unit). */
  eyeletAllowance: string;
  showAdvanced: boolean;
}

export interface ShoelaceResult {
  pattern: LacingPattern;
  eyeletPairs: number;
  horizontalMm: number;
  verticalMm: number;
  freeEndMm: number;
  eyeletAllowanceMm: number;
  lacingPathMm: number;
  totalLengthMm: number;
  recommendedStandardMm: number | null;
  recommendedStandardCm: number | null;
  diagonalMm: number;
  segments: LaceSegment[];
  formulaSteps: string[];
  explanation: string;
  warnings: string[];
}

export type ShoelaceFieldErrors = {
  eyeletPairs?: string;
  horizontalSpacing?: string;
  verticalSpacing?: string;
  freeEndLength?: string;
  eyeletAllowance?: string;
  form?: string;
};

export function createEmptyInput(): ShoelaceInput {
  return {
    pattern: 'criss-cross',
    eyeletPairs: '6',
    horizontalSpacing: '5',
    verticalSpacing: '2',
    freeEndLength: '30',
    unit: 'cm',
    eyeletAllowance: '0',
    showAdvanced: false,
  };
}

export function createBlankInput(): ShoelaceInput {
  return {
    ...createEmptyInput(),
    eyeletPairs: '',
    horizontalSpacing: '',
    verticalSpacing: '',
    freeEndLength: '',
    eyeletAllowance: '',
  };
}
