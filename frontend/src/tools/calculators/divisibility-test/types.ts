/**
 * Divisibility Test Calculator — n mod d === 0 with digit-rule steps.
 */

export const MODEL_NOTE =
  'An integer n is divisible by d when n mod d = 0. Digit rules use |n|; zero is divisible by every nonzero d; division by zero is undefined.';

export const DISCLAIMER =
  'Educational integer helper. Decimals are rejected. Large integers use BigInt. Digit-rule steps are explanations; the authoritative check is exact modulo.';

export const MAX_DIGITS = 2000;

export const COMMON_DIVISORS = [
  2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 18, 20, 25, 50, 100,
] as const;

export type CommonDivisor = (typeof COMMON_DIVISORS)[number];

export type DivisibilityMode = 'single' | 'multiple' | 'custom';

export const MODE_LABELS: Record<DivisibilityMode, string> = {
  single: 'Single test',
  multiple: 'Multiple tests',
  custom: 'Custom divisor',
};

export interface DivisibilityInput {
  mode: DivisibilityMode;
  n: string;
  /** Selected common divisor for single mode */
  divisor: string;
  /** Custom divisor text */
  customDivisor: string;
  /** Selected common divisors for multiple mode (comma-joined sorted ints) */
  multiDivisors: string;
}

export interface DivisorCheckRow {
  divisor: number;
  divisible: boolean;
  remainder: string;
  quotient: string | null;
  ruleLabel: string;
}

export interface DivisibilityResult {
  mode: DivisibilityMode;
  formattedN: string;
  absoluteDigits: string;
  wasNegative: boolean;
  /** Single/custom primary check */
  primary: DivisorCheckRow | null;
  rows: readonly DivisorCheckRow[];
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type DtFieldErrors = {
  form?: string;
  n?: string;
  divisor?: string;
  customDivisor?: string;
  multiDivisors?: string;
};

export function createDefaultInput(): DivisibilityInput {
  return {
    mode: 'single',
    n: '120',
    divisor: '3',
    customDivisor: '7',
    multiDivisors: '2,3,4,5,6,8,9,10,12',
  };
}

export function createBlankInput(): DivisibilityInput {
  return {
    mode: 'single',
    n: '',
    divisor: '3',
    customDivisor: '',
    multiDivisors: '',
  };
}

export function parseMultiDivisors(raw: string): number[] {
  if (!raw.trim()) return [];
  const seen = new Set<number>();
  const out: number[] = [];
  for (const part of raw.split(',')) {
    const t = part.trim();
    if (!t) continue;
    const v = Number(t);
    if (!Number.isInteger(v) || v <= 0) continue;
    if (seen.has(v)) continue;
    seen.add(v);
    out.push(v);
  }
  return out.sort((a, b) => a - b);
}

export function serializeMultiDivisors(vals: number[]): string {
  return [...new Set(vals.filter((v) => Number.isInteger(v) && v > 0))]
    .sort((a, b) => a - b)
    .join(',');
}
