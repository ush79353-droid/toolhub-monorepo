export type HamsterAgeUnit = 'months' | 'years' | 'days';

export interface HamsterAgeInput {
  hamsterAge: string;
  unit: HamsterAgeUnit;
}

export interface HamsterAgeResult {
  hamsterAgeMonths: number;
  humanAgeYears: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HamsterAgeFieldErrors = Partial<
  Record<'form' | 'hamsterAge', string>
>;

export function createDefaultInput(): HamsterAgeInput {
  return { hamsterAge: '6', unit: 'months' };
}

export function createEmptyInput(): HamsterAgeInput {
  return { hamsterAge: '', unit: 'months' };
}
