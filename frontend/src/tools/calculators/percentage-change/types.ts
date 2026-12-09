/**
 * Percentage Change Calculator — change, ±%, difference, reverse, final value.
 */

export type ChangeMode =
  | 'change'
  | 'increase'
  | 'decrease'
  | 'difference'
  | 'reverse'
  | 'final';

export type ChangeDirection = 'increase' | 'decrease';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODE_META: readonly {
  id: ChangeMode;
  title: string;
  labelA: string;
  labelB: string;
  tipA: string;
  tipB: string;
  needsDirection?: boolean;
}[] = [
  {
    id: 'change',
    title: 'Percentage change',
    labelA: 'Original value',
    labelB: 'New value',
    tipA: 'Starting / reference value (V₁).',
    tipB: 'Ending value (V₂).',
  },
  {
    id: 'increase',
    title: 'Percentage increase',
    labelA: 'Original value',
    labelB: 'Increased value',
    tipA: 'Value before the increase.',
    tipB: 'Value after the increase.',
  },
  {
    id: 'decrease',
    title: 'Percentage decrease',
    labelA: 'Original value',
    labelB: 'Reduced value',
    tipA: 'Value before the decrease.',
    tipB: 'Value after the decrease.',
  },
  {
    id: 'difference',
    title: 'Percentage difference',
    labelA: 'First value (A)',
    labelB: 'Second value (B)',
    tipA: 'Neither value is treated as the original base.',
    tipB: 'Second value to compare.',
  },
  {
    id: 'reverse',
    title: 'Original from final + % change',
    labelA: 'Final value',
    labelB: 'Percentage change (%)',
    tipA: 'Value after the change.',
    tipB: 'Percent increase or decrease that was applied.',
    needsDirection: true,
  },
  {
    id: 'final',
    title: 'Final value after % change',
    labelA: 'Original value',
    labelB: 'Percentage change (%)',
    tipA: 'Starting value before the change.',
    tipB: 'Percent to apply as increase or decrease.',
    needsDirection: true,
  },
] as const;

export const MODEL_NOTE =
  'Percentage change = (new − original) / original × 100. Difference uses the average of |A| and |B| instead of a single base.';

export const DISCLAIMER =
  'Conventional percentage change is undefined when the original value is zero. Negative originals keep their sign in the denominator.';

export interface ModeFields {
  a: string;
  b: string;
  direction: ChangeDirection;
}

export type ModeFieldMap = Record<ChangeMode, ModeFields>;

export interface PercentageChangeInput {
  openMode: ChangeMode;
  precision: DecimalPrecision;
  fields: ModeFieldMap;
}

export interface PercentageChangeResult {
  mode: ChangeMode;
  primary: number;
  formattedPrimary: string;
  primarySuffix: string;
  direction: 'increase' | 'decrease' | 'none' | 'n/a';
  absoluteChange: number | null;
  formattedAbsolute: string | null;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
}

export type PercentageChangeFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  direction?: string;
};

export function defaultFields(): ModeFieldMap {
  return {
    change: { a: '100', b: '150', direction: 'increase' },
    increase: { a: '100', b: '125', direction: 'increase' },
    decrease: { a: '200', b: '150', direction: 'decrease' },
    difference: { a: '100', b: '150', direction: 'increase' },
    reverse: { a: '150', b: '50', direction: 'increase' },
    final: { a: '100', b: '50', direction: 'increase' },
  };
}

export function createDefaultInput(): PercentageChangeInput {
  return {
    openMode: 'change',
    precision: DEFAULT_PRECISION,
    fields: defaultFields(),
  };
}

export function createBlankInput(): PercentageChangeInput {
  const blank = {} as ModeFieldMap;
  for (const m of MODE_META) {
    blank[m.id] = { a: '', b: '', direction: 'increase' };
  }
  return {
    openMode: 'change',
    precision: DEFAULT_PRECISION,
    fields: blank,
  };
}
