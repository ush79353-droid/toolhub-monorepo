/** Educational baby formula intake guide — Australian/Stanford-style bands. */

export type AgeUnit = 'mos' | 'days';
export type WeightUnit = 'kg' | 'lb';

export interface BabyFormulaInput {
  ageRaw: string;
  ageUnit: AgeUnit;
  weightRaw: string;
  weightUnit: WeightUnit;
}

export interface BabyFormulaResult {
  /** Single daily volume, or null when a low–high range applies (days 1–4). */
  dailyMl: number | null;
  dailyMlLow: number | null;
  dailyMlHigh: number | null;
  rateLabel: string;
  feedsLabel: string;
  feedsMid: number;
  perFeedMl: number | null;
  perFeedMlLow: number | null;
  perFeedMlHigh: number | null;
  disclaimer: string;
  sourceNote: string;
}

export type BabyFormulaFieldErrors = {
  form?: string;
  ageRaw?: string;
  weightRaw?: string;
};

export function createDefaultInput(): BabyFormulaInput {
  return {
    ageRaw: '',
    ageUnit: 'mos',
    weightRaw: '',
    weightUnit: 'kg',
  };
}

export function createEmptyInput(): BabyFormulaInput {
  return createDefaultInput();
}

export function inputsEqual(a: BabyFormulaInput, b: BabyFormulaInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
