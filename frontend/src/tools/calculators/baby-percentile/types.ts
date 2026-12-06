export type Sex = 'boy' | 'girl';

export type BabyIndicator = 'wfa' | 'lhfa' | 'hcfa';

export interface BabyPercentileInput {
  ageMonths: string;
  sex: Sex;
  weightKg: string;
  heightCm: string;
  headCm: string;
}

export interface BabyIndicatorResult {
  indicator: BabyIndicator;
  label: string;
  value: number;
  unit: string;
  zScore: number;
  percentile: number;
  median: number;
  formattedValue: string;
  formattedZScore: string;
  formattedPercentile: string;
  formattedMedian: string;
  rangeText: string;
}

export interface BabyPercentileResult {
  ageMonths: number;
  sex: Sex;
  indicators: readonly BabyIndicatorResult[];
  sourceLabel: string;
  disclaimer: string;
}

export type BabyPercentileFieldErrors = {
  form?: string;
  ageMonths?: string;
  weightKg?: string;
  heightCm?: string;
  headCm?: string;
};

/** Screenshot defaults: Girl, blank age 0–24 months, optional measurements empty. */
export function createDefaultInput(): BabyPercentileInput {
  return {
    ageMonths: '',
    sex: 'girl',
    weightKg: '',
    heightCm: '',
    headCm: '',
  };
}

export function createEmptyInput(): BabyPercentileInput {
  return createDefaultInput();
}

/** 12-month girl at WHO medians → ~50th for all entered measures. */
export function createExampleInput(): BabyPercentileInput {
  return {
    ageMonths: '12',
    sex: 'girl',
    weightKg: '8.9481',
    heightCm: '74.015',
    headCm: '44.8965',
  };
}

export function inputsEqual(
  a: BabyPercentileInput,
  b: BabyPercentileInput,
): boolean {
  return (
    a.ageMonths === b.ageMonths &&
    a.sex === b.sex &&
    a.weightKg === b.weightKg &&
    a.heightCm === b.heightCm &&
    a.headCm === b.headCm
  );
}