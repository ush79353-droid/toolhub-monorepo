/**
 * Percentage Calculator — multi-mode percent utilities.
 */

export type PercentageMode =
  | 'of'
  | 'proportion'
  | 'reverse'
  | 'increase'
  | 'decrease'
  | 'change'
  | 'difference'
  | 'points'
  | 'after-discount'
  | 'before-discount'
  | 'reverse-increase'
  | 'reverse-decrease';

export type DecimalPrecision = 0 | 1 | 2 | 3 | 4;

export const PRECISION_OPTIONS: readonly DecimalPrecision[] = [
  0, 1, 2, 3, 4,
] as const;

export const DEFAULT_PRECISION: DecimalPrecision = 2;

export const MODE_META: readonly {
  id: PercentageMode;
  title: string;
  labelA: string;
  labelB: string;
  tipA: string;
  tipB: string;
}[] = [
  {
    id: 'of',
    title: 'What is X% of Y?',
    labelA: 'Percentage (%)',
    labelB: 'Number',
    tipA: 'The percent to take of the number.',
    tipB: 'The whole or base amount.',
  },
  {
    id: 'proportion',
    title: 'X is what percentage of Y?',
    labelA: 'Part value (X)',
    labelB: 'Total value (Y)',
    tipA: 'The portion you are measuring.',
    tipB: 'The whole you compare against.',
  },
  {
    id: 'reverse',
    title: 'X is Y% of what number?',
    labelA: 'Known value (X)',
    labelB: 'Percentage (Y)',
    tipA: 'The known portion amount.',
    tipB: 'What percent that amount represents.',
  },
  {
    id: 'increase',
    title: 'Percentage increase',
    labelA: 'Original value',
    labelB: 'New value',
    tipA: 'Starting amount before the increase.',
    tipB: 'Amount after the increase.',
  },
  {
    id: 'decrease',
    title: 'Percentage decrease',
    labelA: 'Original value',
    labelB: 'New value',
    tipA: 'Starting amount before the decrease.',
    tipB: 'Amount after the decrease.',
  },
  {
    id: 'change',
    title: 'Percentage change',
    labelA: 'Starting value',
    labelB: 'Ending value',
    tipA: 'Reference starting amount.',
    tipB: 'Ending amount after the change.',
  },
  {
    id: 'difference',
    title: 'Percentage difference',
    labelA: 'First value (A)',
    labelB: 'Second value (B)',
    tipA: 'First value (order does not assign a base).',
    tipB: 'Second value to compare.',
  },
  {
    id: 'points',
    title: 'Percentage points',
    labelA: 'First percentage',
    labelB: 'Second percentage',
    tipA: 'Starting percentage (e.g. 20).',
    tipB: 'Ending percentage (e.g. 25).',
  },
  {
    id: 'after-discount',
    title: 'Price after discount',
    labelA: 'Original price',
    labelB: 'Discount (%)',
    tipA: 'Price before discount.',
    tipB: 'Discount percent off.',
  },
  {
    id: 'before-discount',
    title: 'Original price before discount',
    labelA: 'Discounted price',
    labelB: 'Discount (%)',
    tipA: 'Price after discount was applied.',
    tipB: 'Discount percent that was taken off.',
  },
  {
    id: 'reverse-increase',
    title: 'Original before percentage increase',
    labelA: 'Final value',
    labelB: 'Increase (%)',
    tipA: 'Value after the increase.',
    tipB: 'Percent increase that was applied.',
  },
  {
    id: 'reverse-decrease',
    title: 'Original before percentage decrease',
    labelA: 'Final value',
    labelB: 'Decrease (%)',
    tipA: 'Value after the decrease.',
    tipB: 'Percent decrease that was applied.',
  },
] as const;

export const MODEL_NOTE =
  'Pick a mode, enter two values, and get the result with steps. Percentage change uses a starting base; percentage difference uses the average of both values.';

export const DISCLAIMER =
  'Educational math only. Choose the mode that matches your question — “% of”, “% change”, and “% difference” answer different problems.';

export interface ModeFields {
  a: string;
  b: string;
}

export type ModeFieldMap = Record<PercentageMode, ModeFields>;

export interface PercentageInput {
  openMode: PercentageMode;
  precision: DecimalPrecision;
  fields: ModeFieldMap;
}

export interface PercentageResult {
  mode: PercentageMode;
  primary: number;
  formattedPrimary: string;
  primarySuffix: string;
  secondaryLines: readonly string[];
  steps: readonly string[];
  explanation: string;
  direction?: 'increase' | 'decrease' | 'none';
}

export type PercentageFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
};

export function defaultFields(): ModeFieldMap {
  return {
    of: { a: '25', b: '200' },
    proportion: { a: '25', b: '200' },
    reverse: { a: '50', b: '25' },
    increase: { a: '100', b: '125' },
    decrease: { a: '200', b: '150' },
    change: { a: '80', b: '100' },
    difference: { a: '100', b: '150' },
    points: { a: '20', b: '25' },
    'after-discount': { a: '100', b: '20' },
    'before-discount': { a: '80', b: '20' },
    'reverse-increase': { a: '125', b: '25' },
    'reverse-decrease': { a: '150', b: '25' },
  };
}

export function createDefaultInput(): PercentageInput {
  return {
    openMode: 'of',
    precision: DEFAULT_PRECISION,
    fields: defaultFields(),
  };
}

export function createBlankInput(): PercentageInput {
  const blank = {} as ModeFieldMap;
  for (const m of MODE_META) {
    blank[m.id] = { a: '', b: '' };
  }
  return {
    openMode: 'of',
    precision: DEFAULT_PRECISION,
    fields: blank,
  };
}
