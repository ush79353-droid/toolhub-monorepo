/**
 * Harmonic Series Calculator — finite partial sums & harmonic numbers.
 */

export type CalcMode =
  | 'partial'
  | 'harmonic-number'
  | 'generalized'
  | 'alternating'
  | 'term';

export type SeriesFamily = 'standard' | 'generalized' | 'alternating';

export const CALC_MODES: readonly {
  id: CalcMode;
  label: string;
}[] = [
  { id: 'partial', label: 'Harmonic series partial sum' },
  { id: 'harmonic-number', label: 'Harmonic number' },
  { id: 'generalized', label: 'Generalized harmonic series' },
  { id: 'alternating', label: 'Alternating harmonic series' },
  { id: 'term', label: 'Individual harmonic series term' },
];

export const SERIES_FAMILIES: readonly {
  id: SeriesFamily;
  label: string;
}[] = [
  { id: 'standard', label: 'Standard harmonic series' },
  { id: 'generalized', label: 'Generalized harmonic series' },
  { id: 'alternating', label: 'Alternating harmonic series' },
];

export const PRECISION_OPTIONS = [2, 4, 6, 8, 10, 12] as const;
export type PrecisionOption = (typeof PRECISION_OPTIONS)[number];

/** Exact loop limit — beyond this, Hn asymptotic is used (labeled). */
export const MAX_EXACT_TERMS = 50_000;
export const MAX_TABLE_ROWS = 200;
export const MAX_EXPANSION_TERMS = 40;

export const EULER_MASCHERONI = 0.5772156649015328606;
export const LN2 = Math.LN2;

export const MODEL_NOTE =
  'Finite sums are exact loop accumulations (Kahan) up to the term limit. Infinite-series convergence notes describe the infinite case, not the displayed partial sum.';

export const DISCLAIMER =
  'Educational mathematics tool. Partial sums are not infinite sums. Asymptotic Hn values (very large n) are labeled approximations.';

export const GUIDANCE_NOTE =
  'Choose a calculation mode, set the starting term and term count (or n for Hn), pick series family and precision, then read the partial sum and expansion.';

export interface HarmonicSeriesInput {
  calcMode: CalcMode;
  seriesFamily: SeriesFamily;
  startTerm: string;
  termCount: string;
  /** Used for harmonic-number mode (Hn) and individual term index. */
  n: string;
  exponent: string;
  precision: PrecisionOption;
}

export type ConvergenceClass =
  | 'divergent-positive'
  | 'convergent-absolute'
  | 'convergent-conditional'
  | 'finite-only'
  | 'unknown';

export interface HarmonicTermRow {
  index: number;
  term: number;
  partial: number;
}

export interface HarmonicSeriesResult {
  calcMode: CalcMode;
  calcModeLabel: string;
  seriesFamily: SeriesFamily;
  seriesFamilyLabel: string;
  start: number;
  termCount: number;
  end: number;
  exponent: number | null;
  precision: PrecisionOption;
  sum: number;
  sumLabel: string;
  firstTerm: number;
  lastTerm: number;
  firstTermLabel: string;
  lastTermLabel: string;
  formulaLatex: string;
  expansion: string;
  expansionNumeric: string;
  convergence: ConvergenceClass;
  convergenceLabel: string;
  infiniteLimitLabel: string | null;
  interpretation: string;
  usedApproximation: boolean;
  approximationNote: string | null;
  table: readonly HarmonicTermRow[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type HarmonicSeriesFieldErrors = {
  startTerm?: string;
  termCount?: string;
  n?: string;
  exponent?: string;
  form?: string;
};

export function createEmptyInput(): HarmonicSeriesInput {
  return {
    calcMode: 'partial',
    seriesFamily: 'standard',
    startTerm: '1',
    termCount: '10',
    n: '10',
    exponent: '2',
    precision: 10,
  };
}

export function createBlankInput(): HarmonicSeriesInput {
  return createEmptyInput();
}
