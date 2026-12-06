/**
 * Baby Percentile Calculator — WHO WFA, LHFA, HCFA LMS (0–24 months).
 */

import {
  whoAdjustedZScore,
  zToPercentile,
} from '../bmi-percentile/calculation';
import type { WhoBmiLms } from '../bmi-percentile/datasets';
import {
  WHO_BABY_AGE_MONTHS_MAX,
  WHO_BABY_AGE_MONTHS_MIN,
  WHO_HCFA_LMS_BOYS,
  WHO_HCFA_LMS_GIRLS,
  WHO_LHFA_LMS_BOYS,
  WHO_LHFA_LMS_GIRLS,
  WHO_WFA_LMS_BOYS,
  WHO_WFA_LMS_GIRLS,
  type WhoLms,
  type WhoWfaLms,
} from './datasets';
import type { BabyIndicator, BabyIndicatorResult, Sex } from './types';

export const WHO_BABY_SOURCE =
  "This tool is based on WHO's child growth standards.";

export const DISCLAIMER =
  'Educational weight-, length/height-, and head-circumference-for-age percentiles using WHO Child Growth Standards (0–24 months). Not a diagnosis. Discuss results with a qualified clinician.';

const INDICATOR_META: Record<
  BabyIndicator,
  { label: string; unit: string; medianLabel: string }
> = {
  wfa: {
    label: 'Weight-for-age',
    unit: 'kg',
    medianLabel: 'WHO median weight',
  },
  lhfa: {
    label: 'Length/height-for-age',
    unit: 'cm',
    medianLabel: 'WHO median length/height',
  },
  hcfa: {
    label: 'Head circumference-for-age',
    unit: 'cm',
    medianLabel: 'WHO median head circumference',
  },
};

function lmsTable(
  indicator: BabyIndicator,
  sex: Sex,
): readonly WhoLms[] | readonly WhoWfaLms[] {
  switch (indicator) {
    case 'wfa':
      return sex === 'boy' ? WHO_WFA_LMS_BOYS : WHO_WFA_LMS_GIRLS;
    case 'lhfa':
      return sex === 'boy' ? WHO_LHFA_LMS_BOYS : WHO_LHFA_LMS_GIRLS;
    case 'hcfa':
      return sex === 'boy' ? WHO_HCFA_LMS_BOYS : WHO_HCFA_LMS_GIRLS;
  }
}

export function lookupBabyLms(
  ageMonths: number,
  sex: Sex,
  indicator: BabyIndicator,
): WhoLms {
  if (
    !Number.isFinite(ageMonths) ||
    ageMonths < WHO_BABY_AGE_MONTHS_MIN ||
    ageMonths > WHO_BABY_AGE_MONTHS_MAX
  ) {
    throw new Error(
      `Age must be between ${WHO_BABY_AGE_MONTHS_MIN} and ${WHO_BABY_AGE_MONTHS_MAX} months (WHO child standards).`,
    );
  }
  const table = lmsTable(indicator, sex);
  const lo = Math.floor(ageMonths);
  const hi = Math.ceil(ageMonths);
  if (lo === hi) return table[lo]!;
  const t = ageMonths - lo;
  const a = table[lo]!;
  const b = table[hi]!;
  return {
    L: a.L + (b.L - a.L) * t,
    M: a.M + (b.M - a.M) * t,
    S: a.S + (b.S - a.S) * t,
  };
}

export function whoPercentileRangeText(percentile: number): string {
  if (!Number.isFinite(percentile)) {
    return 'Unable to classify this percentile.';
  }
  if (percentile < 3) {
    return 'Below the 3rd percentile — lower than most infants of the same age and sex in the WHO reference (educational; not diagnostic).';
  }
  if (percentile > 97) {
    return 'Above the 97th percentile — higher than most infants of the same age and sex in the WHO reference (educational; not diagnostic).';
  }
  return 'Between the 3rd and 97th percentiles — within the usual WHO reference range for age and sex (educational; not diagnostic).';
}

function formatPercentile(n: number): string {
  if (n < 0.1) return '<0.1';
  if (n > 99.9) return '>99.9';
  return n.toFixed(1);
}

function formatValue(indicator: BabyIndicator, value: number): string {
  if (indicator === 'wfa') return value.toFixed(2);
  return value.toFixed(1);
}

export function calculateIndicatorPercentile(input: {
  ageMonths: number;
  sex: Sex;
  indicator: BabyIndicator;
  value: number;
}): BabyIndicatorResult {
  const { ageMonths, sex, indicator, value } = input;
  if (!Number.isFinite(value) || !(value > 0)) {
    throw new Error('Measurement must be a positive finite number.');
  }
  const lms = lookupBabyLms(ageMonths, sex, indicator);
  const zScore = whoAdjustedZScore(value, lms as WhoBmiLms);
  const percentile = zToPercentile(zScore);
  if (!Number.isFinite(zScore) || !Number.isFinite(percentile)) {
    throw new Error('Unable to compute percentile for these inputs.');
  }
  const meta = INDICATOR_META[indicator];
  return {
    indicator,
    label: meta.label,
    value,
    unit: meta.unit,
    zScore,
    percentile,
    median: lms.M,
    formattedValue: formatValue(indicator, value),
    formattedZScore: zScore.toFixed(2),
    formattedPercentile: formatPercentile(percentile),
    formattedMedian: formatValue(indicator, lms.M),
    rangeText: whoPercentileRangeText(percentile),
  };
}

export interface BabyPercentileMathInput {
  ageMonths: number;
  sex: Sex;
  weightKg?: number;
  heightCm?: number;
  headCm?: number;
}

export function calculateBabyPercentile(
  input: BabyPercentileMathInput,
): { indicators: BabyIndicatorResult[] } {
  const { ageMonths, sex, weightKg, heightCm, headCm } = input;
  const indicators: BabyIndicatorResult[] = [];
  if (weightKg != null) {
    indicators.push(
      calculateIndicatorPercentile({
        ageMonths,
        sex,
        indicator: 'wfa',
        value: weightKg,
      }),
    );
  }
  if (heightCm != null) {
    indicators.push(
      calculateIndicatorPercentile({
        ageMonths,
        sex,
        indicator: 'lhfa',
        value: heightCm,
      }),
    );
  }
  if (headCm != null) {
    indicators.push(
      calculateIndicatorPercentile({
        ageMonths,
        sex,
        indicator: 'hcfa',
        value: headCm,
      }),
    );
  }
  if (indicators.length === 0) {
    throw new Error('Enter at least one measurement.');
  }
  return { indicators };
}