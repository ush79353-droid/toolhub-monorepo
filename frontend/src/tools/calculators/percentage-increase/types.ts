/**
 * Percentage Increase Calculator — growth from initial to final.
 */

export type IncreaseMode =
  | 'increase'
  | 'decrease'
  | 'change'
  | 'final-after'
  | 'original-before';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODE_META: readonly {
  id: IncreaseMode;
  title: string;
  labelA: string;
  labelB: string;
  tipA: string;
  tipB: string;
}[] = [
  {
    id: 'increase',
    title: 'Percentage increase',
    labelA: 'Initial value',
    labelB: 'Final value',
    tipA: 'Starting amount before the increase.',
    tipB: 'Amount after the increase.',
  },
  {
    id: 'decrease',
    title: 'Percentage decrease (related)',
    labelA: 'Initial value',
    labelB: 'Final value',
    tipA: 'Starting amount before the reduction.',
    tipB: 'Amount after the reduction.',
  },
  {
    id: 'change',
    title: 'Percentage change (±)',
    labelA: 'Initial value',
    labelB: 'Final value',
    tipA: 'Starting / reference value.',
    tipB: 'Ending value (can be higher or lower).',
  },
  {
    id: 'final-after',
    title: 'Final value after increase',
    labelA: 'Initial value',
    labelB: 'Increase (%)',
    tipA: 'Starting amount.',
    tipB: 'Percent increase to apply.',
  },
  {
    id: 'original-before',
    title: 'Original value before increase',
    labelA: 'Final value',
    labelB: 'Increase (%)',
    tipA: 'Amount after the increase.',
    tipB: 'Percent increase that was applied (must be > −100%).',
  },
] as const;

export const MODEL_NOTE =
  'Percentage increase = (final − initial) / initial × 100. Requires a nonzero initial value.';

export const DISCLAIMER =
  'If the final value is lower than the initial, that is a decrease — this tool reports that instead of inventing a negative increase. Zero initial is undefined.';

export interface ModeFields {
  a: string;
  b: string;
}

export type ModeFieldMap = Record<IncreaseMode, ModeFields>;

export interface PercentageIncreaseInput {
  openMode: IncreaseMode;
  precision: DecimalPrecision;
  fields: ModeFieldMap;
}

export interface PercentageIncreaseResult {
  mode: IncreaseMode;
  primary: number;
  formattedPrimary: string;
  primarySuffix: string;
  status: 'increase' | 'decrease' | 'none' | 'result';
  signedDifference: number | null;
  absoluteIncrease: number | null;
  formattedSignedDiff: string | null;
  formattedAbsolute: string | null;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type PercentageIncreaseFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
};

export function defaultFields(): ModeFieldMap {
  return {
    increase: { a: '100', b: '150' },
    decrease: { a: '200', b: '150' },
    change: { a: '100', b: '150' },
    'final-after': { a: '100', b: '25' },
    'original-before': { a: '150', b: '50' },
  };
}

export function createDefaultInput(): PercentageIncreaseInput {
  return {
    openMode: 'increase',
    precision: DEFAULT_PRECISION,
    fields: defaultFields(),
  };
}

export function createBlankInput(): PercentageIncreaseInput {
  const blank = {} as ModeFieldMap;
  for (const m of MODE_META) {
    blank[m.id] = { a: '', b: '' };
  }
  return {
    openMode: 'increase',
    precision: DEFAULT_PRECISION,
    fields: blank,
  };
}
