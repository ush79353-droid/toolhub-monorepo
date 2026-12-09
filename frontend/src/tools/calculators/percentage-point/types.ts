/**
 * Percentage Point Calculator — PP difference, relative %, numeric values, bps.
 */

export type PpMode = 'points' | 'numeric' | 'convert';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODE_META: readonly { id: PpMode; title: string }[] = [
  { id: 'points', title: 'Percentage points' },
  { id: 'numeric', title: 'Numeric values' },
  { id: 'convert', title: 'PP ↔ basis points / decimal' },
] as const;

export const MODEL_NOTE =
  'Percentage points (pp) = P₂ − P₁. Relative % change = (P₂ − P₁) / P₁ × 100. Do not mix them up.';

export const DISCLAIMER =
  'A move from 20% to 25% is +5 pp, but a +25% relative change. Zero initial percent makes relative change undefined.';

export interface PointsFields {
  p1: string;
  p2: string;
}

export interface NumericFields {
  initialValue: string;
  initialTotal: string;
  finalValue: string;
  finalTotal: string;
}

export interface ConvertFields {
  amount: string;
  /** What the amount represents before conversion. */
  from: 'pp' | 'bps' | 'decimal';
}

export interface PercentagePointInput {
  openMode: PpMode;
  precision: DecimalPrecision;
  points: PointsFields;
  numeric: NumericFields;
  convert: ConvertFields;
}

export type PpStatus = 'increase' | 'decrease' | 'none' | 'result';

export interface PercentagePointResult {
  mode: PpMode;
  primary: number;
  formattedPrimary: string;
  primarySuffix: string;
  status: PpStatus;
  relativeChange: number | null;
  formattedRelative: string | null;
  absolutePp: number | null;
  formattedAbsolute: string | null;
  basisPoints: number | null;
  formattedBps: string | null;
  decimal: number | null;
  formattedDecimal: string | null;
  initialPercent: number | null;
  finalPercent: number | null;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type PercentagePointFieldErrors = {
  form?: string;
  p1?: string;
  p2?: string;
  initialValue?: string;
  initialTotal?: string;
  finalValue?: string;
  finalTotal?: string;
  amount?: string;
};

export function createDefaultInput(): PercentagePointInput {
  return {
    openMode: 'points',
    precision: DEFAULT_PRECISION,
    points: { p1: '20', p2: '25' },
    numeric: {
      initialValue: '5',
      initialTotal: '100',
      finalValue: '7',
      finalTotal: '100',
    },
    convert: { amount: '2.5', from: 'pp' },
  };
}

export function createBlankInput(): PercentagePointInput {
  return {
    openMode: 'points',
    precision: DEFAULT_PRECISION,
    points: { p1: '', p2: '' },
    numeric: {
      initialValue: '',
      initialTotal: '',
      finalValue: '',
      finalTotal: '',
    },
    convert: { amount: '', from: 'pp' },
  };
}
