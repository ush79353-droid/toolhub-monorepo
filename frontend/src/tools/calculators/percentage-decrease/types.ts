/**
 * Percentage Decrease Calculator — reduction from initial to final.
 */

export type DecreaseMode =
  | 'decrease'
  | 'increase'
  | 'final-after'
  | 'original-before';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODE_META: readonly {
  id: DecreaseMode;
  title: string;
  labelA: string;
  labelB: string;
  tipA: string;
  tipB: string;
}[] = [
  {
    id: 'decrease',
    title: 'Percentage decrease',
    labelA: 'Initial value',
    labelB: 'Final value',
    tipA: 'Starting amount before the reduction.',
    tipB: 'Amount after the reduction.',
  },
  {
    id: 'increase',
    title: 'Percentage increase (related)',
    labelA: 'Initial value',
    labelB: 'Final value',
    tipA: 'Starting amount before the increase.',
    tipB: 'Amount after the increase.',
  },
  {
    id: 'final-after',
    title: 'Final value after decrease',
    labelA: 'Initial value',
    labelB: 'Decrease (%)',
    tipA: 'Starting amount.',
    tipB: 'Percent reduction to apply (< 100%).',
  },
  {
    id: 'original-before',
    title: 'Original value before decrease',
    labelA: 'Final value',
    labelB: 'Decrease (%)',
    tipA: 'Amount after the decrease.',
    tipB: 'Percent reduction that was applied (< 100%).',
  },
] as const;

export const MODEL_NOTE =
  'Percentage decrease = (initial − final) / initial × 100. Requires a positive initial value and a final value no greater than the initial.';

export const DISCLAIMER =
  'If the final value is greater than the initial, the quantity increased — this tool reports that instead of inventing a negative decrease.';

export interface ModeFields {
  a: string;
  b: string;
}

export type ModeFieldMap = Record<DecreaseMode, ModeFields>;

export interface PercentageDecreaseInput {
  openMode: DecreaseMode;
  precision: DecimalPrecision;
  fields: ModeFieldMap;
}

export interface PercentageDecreaseResult {
  mode: DecreaseMode;
  primary: number;
  formattedPrimary: string;
  primarySuffix: string;
  status: 'decrease' | 'increase' | 'none' | 'result';
  signedDifference: number | null;
  absoluteDecrease: number | null;
  remainingPercent: number | null;
  formattedSignedDiff: string | null;
  formattedAbsolute: string | null;
  formattedRemaining: string | null;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type PercentageDecreaseFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
};

export function defaultFields(): ModeFieldMap {
  return {
    decrease: { a: '100', b: '80' },
    increase: { a: '100', b: '125' },
    'final-after': { a: '100', b: '20' },
    'original-before': { a: '80', b: '20' },
  };
}

export function createDefaultInput(): PercentageDecreaseInput {
  return {
    openMode: 'decrease',
    precision: DEFAULT_PRECISION,
    fields: defaultFields(),
  };
}

export function createBlankInput(): PercentageDecreaseInput {
  const blank = {} as ModeFieldMap;
  for (const m of MODE_META) {
    blank[m.id] = { a: '', b: '' };
  }
  return {
    openMode: 'decrease',
    precision: DEFAULT_PRECISION,
    fields: blank,
  };
}
