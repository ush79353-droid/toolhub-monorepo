/**
 * Height Percentile — WHO length/height-for-age (0–60 completed months).
 *
 * WHO: z via whoAdjustedZScore (±3 SD tail). Percentile = 100 × Φ(z).
 * Under 24 months: recumbent length; at/after 24 months: standing height (WHO).
 */

import {
  whoAdjustedZScore,
  zToPercentile,
} from '../bmi-percentile/calculation';
import type { WhoBmiLms } from '../bmi-percentile/datasets';
import {
  WHO_LHFA_AGE_MONTHS_MAX,
  WHO_LHFA_AGE_MONTHS_MIN,
  WHO_LHFA_LMS_BOYS,
  WHO_LHFA_LMS_GIRLS,
  type WhoLhfaLms,
} from './datasets';
import type { HeightUnit, Sex } from './types';

export const CM_PER_INCH = 2.54;

export const WHO_LHFA_SOURCE =
  "This tool is based on WHO's child growth standards.";

export const DISCLAIMER =
  'Educational length/height-for-age percentile using WHO Child Growth Standards (birth to 5 years). Not a diagnosis. Growth trend and clinical assessment matter — discuss results with a qualified clinician.';

export type MeasurementMode = 'length' | 'height';

const CHART_PERCENTILE_Z = [
  { p: 3, z: -1.88079360873544 },
  { p: 15, z: -1.03643338949179 },
  { p: 50, z: 0 },
  { p: 85, z: 1.03643338949179 },
  { p: 97, z: 1.88079360873544 },
] as const;

export interface HeightPercentileMathInput {
  ageMonths: number;
  sex: Sex;
  heightCm: number;
}

export interface ChartPoint {
  ageMonths: number;
  heightCm: number;
}

export interface ChartCurve {
  percentile: number;
  points: ChartPoint[];
}

export interface HeightPercentileMathResult {
  ageMonths: number;
  sex: Sex;
  heightCm: number;
  measurementMode: MeasurementMode;
  zScore: number;
  percentile: number;
  medianHeightCm: number;
  sourceLabel: string;
  rangeText: string;
  formattedHeightCm: string;
  formattedZScore: string;
  formattedPercentile: string;
  formattedMedian: string;
  disclaimer: string;
  chartCurves: ChartCurve[];
  accessibleChartSummary: string;
}

export function ageToMonths(age: number, unit: 'mos' | 'yrs'): number {
  return unit === 'yrs' ? age * 12 : age;
}

export function heightToCm(value: number, unit: HeightUnit): number {
  return unit === 'in' ? value * CM_PER_INCH : value;
}

export function measurementModeForAge(ageMonths: number): MeasurementMode {
  return ageMonths < 24 ? 'length' : 'height';
}

function whoTable(sex: Sex): readonly WhoLhfaLms[] {
  return sex === 'boy' ? WHO_LHFA_LMS_BOYS : WHO_LHFA_LMS_GIRLS;
}

export function lookupWhoLhfaLms(ageMonths: number, sex: Sex): WhoLhfaLms {
  if (
    !Number.isFinite(ageMonths) ||
    ageMonths < WHO_LHFA_AGE_MONTHS_MIN ||
    ageMonths > WHO_LHFA_AGE_MONTHS_MAX
  ) {
    throw new Error(
      `Age must be between ${WHO_LHFA_AGE_MONTHS_MIN} and ${WHO_LHFA_AGE_MONTHS_MAX} months.`,
    );
  }
  const table = whoTable(sex);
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

function lmsValueAtZ(lms: WhoLhfaLms, z: number): number {
  const { L, M, S } = lms;
  if (L === 0) return M * Math.exp(S * z);
  const base = 1 + L * S * z;
  if (base <= 0) return NaN;
  return M * Math.pow(base, 1 / L);
}

export function buildWhoChartCurves(sex: Sex): ChartCurve[] {
  const ages = Array.from({ length: WHO_LHFA_AGE_MONTHS_MAX + 1 }, (_, i) => i);
  return CHART_PERCENTILE_Z.map(({ p, z }) => ({
    percentile: p,
    points: ages.map((ageMonths) => {
      const lms = lookupWhoLhfaLms(ageMonths, sex);
      return { ageMonths, heightCm: lmsValueAtZ(lms, z) };
    }),
  }));
}

function formatPercentile(n: number): string {
  if (n < 0.1) return '<0.1';
  if (n > 99.9) return '>99.9';
  return n.toFixed(1);
}

export function heightPercentileRangeText(percentile: number): string {
  if (!Number.isFinite(percentile)) {
    return 'Unable to classify this percentile.';
  }
  if (percentile < 3) {
    return 'Below the 3rd percentile — shorter than most children of the same age and sex in the WHO reference (educational; not diagnostic).';
  }
  if (percentile > 97) {
    return 'Above the 97th percentile — taller than most children of the same age and sex in the WHO reference (educational; not diagnostic).';
  }
  return 'Between the 3rd and 97th percentiles — within the usual WHO reference range for age and sex (educational; not diagnostic).';
}

export function calculateHeightPercentile(
  input: HeightPercentileMathInput,
): HeightPercentileMathResult {
  const { ageMonths, sex, heightCm } = input;
  if (!Number.isFinite(heightCm) || !(heightCm > 0)) {
    throw new Error('Height must be a positive finite number.');
  }
  if (
    !Number.isFinite(ageMonths) ||
    ageMonths < WHO_LHFA_AGE_MONTHS_MIN ||
    ageMonths > WHO_LHFA_AGE_MONTHS_MAX
  ) {
    throw new Error(
      `Age must be between ${WHO_LHFA_AGE_MONTHS_MIN} and ${WHO_LHFA_AGE_MONTHS_MAX} months (birth to 5 years).`,
    );
  }

  const lms = lookupWhoLhfaLms(ageMonths, sex);
  const medianHeightCm = lms.M;
  const zScore = whoAdjustedZScore(heightCm, lms as WhoBmiLms);
  const percentile = zToPercentile(zScore);
  if (!Number.isFinite(zScore) || !Number.isFinite(percentile)) {
    throw new Error('Unable to compute percentile for these inputs.');
  }

  const measurementMode = measurementModeForAge(ageMonths);
  const chartCurves = buildWhoChartCurves(sex);
  const rangeText = heightPercentileRangeText(percentile);

  return {
    ageMonths,
    sex,
    heightCm,
    measurementMode,
    zScore,
    percentile,
    medianHeightCm,
    sourceLabel: WHO_LHFA_SOURCE,
    rangeText,
    formattedHeightCm: heightCm.toFixed(1),
    formattedZScore: zScore.toFixed(2),
    formattedPercentile: formatPercentile(percentile),
    formattedMedian: medianHeightCm.toFixed(1),
    disclaimer: DISCLAIMER,
    chartCurves,
    accessibleChartSummary: `WHO length/height-for-age chart (${sex}), age ${ageMonths.toFixed(1)} months, measurement ${heightCm.toFixed(1)} cm at the ${formatPercentile(percentile)} percentile.`,
  };
}