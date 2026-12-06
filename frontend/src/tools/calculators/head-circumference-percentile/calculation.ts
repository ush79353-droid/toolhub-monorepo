/**
 * Head Circumference Percentile — WHO HCFA (0–60 mo) with CDC HCAGEINF (24–36 mo).
 *
 * WHO: z via whoAdjustedZScore (±3 SD tail). CDC: standard LMS z (HCAGEINF).
 * Percentile = 100 × Φ(z).
 */

import {
  lmsZScore,
  whoAdjustedZScore,
  zToPercentile,
} from '../bmi-percentile/calculation';
import type { WhoBmiLms } from '../bmi-percentile/datasets';
import { whoPercentileRangeText } from '../baby-percentile/calculation';
import {
  CDC_HCAGEINF_ROWS,
  CDC_HCAGEINF_SOURCE,
  type CdcHcageinfRow,
} from './cdc-hcageinf-lms';
import {
  WHO_HCFA_AGE_MONTHS_MAX,
  WHO_HCFA_AGE_MONTHS_MIN,
  WHO_HCFA_LMS_BOYS,
  WHO_HCFA_LMS_GIRLS,
  type WhoHcfaLms,
} from './datasets';
import type { HeadCircUnit, Sex } from './types';

export const CM_PER_INCH = 2.54;

export const WHO_HCFA_SOURCE =
  "This tool is based on WHO's child growth standards.";

export const DISCLAIMER =
  'Educational head-circumference-for-age percentile. Not a diagnosis. Growth trend and clinical assessment matter — discuss results with a qualified clinician.';

export type GrowthStandard = 'who' | 'cdc';

const CHART_PERCENTILE_Z = [
  { p: 3, z: -1.88079360873544 },
  { p: 15, z: -1.03643338949179 },
  { p: 50, z: 0 },
  { p: 85, z: 1.03643338949179 },
  { p: 97, z: 1.88079360873544 },
] as const;

export interface HeadCircumferencePercentileMathInput {
  ageMonths: number;
  sex: Sex;
  headCircCm: number;
}

export interface ChartPoint {
  ageMonths: number;
  headCm: number;
}

export interface ChartCurve {
  percentile: number;
  points: ChartPoint[];
}

export interface HeadCircumferencePercentileMathResult {
  ageMonths: number;
  sex: Sex;
  headCircCm: number;
  zScore: number;
  percentile: number;
  medianHeadCm: number;
  standard: GrowthStandard;
  sourceLabel: string;
  rangeText: string;
  formattedHeadCm: string;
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

export function headCircToCm(value: number, unit: HeadCircUnit): number {
  return unit === 'in' ? value * CM_PER_INCH : value;
}

function sexToCdcCode(sex: Sex): 1 | 2 {
  return sex === 'boy' ? 1 : 2;
}

export function selectGrowthStandard(ageMonths: number): GrowthStandard {
  if (ageMonths > 24 && ageMonths <= 36) return 'cdc';
  return 'who';
}

function whoTable(sex: Sex): readonly WhoHcfaLms[] {
  return sex === 'boy' ? WHO_HCFA_LMS_BOYS : WHO_HCFA_LMS_GIRLS;
}

export function lookupWhoHcfaLms(
  ageMonths: number,
  sex: Sex,
): WhoHcfaLms {
  if (
    !Number.isFinite(ageMonths) ||
    ageMonths < WHO_HCFA_AGE_MONTHS_MIN ||
    ageMonths > WHO_HCFA_AGE_MONTHS_MAX
  ) {
    throw new Error(
      `Age must be between ${WHO_HCFA_AGE_MONTHS_MIN} and ${WHO_HCFA_AGE_MONTHS_MAX} months.`,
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

function interpolateCdcHc(
  sex: Sex,
  ageMonths: number,
): CdcHcageinfRow {
  const code = sexToCdcCode(sex);
  const rows = CDC_HCAGEINF_ROWS.filter((r) => r.sex === code);
  const agemos =
    ageMonths === 0 ? 0 : Math.max(0, Math.floor(ageMonths) + 0.5);
  const first = rows[0]!;
  const last = rows[rows.length - 1]!;
  if (agemos <= first.agemos) return first;
  if (agemos >= last.agemos) return last;
  for (let i = 1; i < rows.length; i += 1) {
    const right = rows[i]!;
    const left = rows[i - 1]!;
    if (agemos === right.agemos) return right;
    if (agemos < right.agemos) {
      const span = right.agemos - left.agemos;
      const t = (agemos - left.agemos) / span;
      return {
        sex: code,
        agemos,
        L: left.L + t * (right.L - left.L),
        M: left.M + t * (right.M - left.M),
        S: left.S + t * (right.S - left.S),
      };
    }
  }
  return last;
}

function lmsValueAtZ(lms: WhoHcfaLms, z: number): number {
  const { L, M, S } = lms;
  if (L === 0) return M * Math.exp(S * z);
  const base = 1 + L * S * z;
  if (base <= 0) return NaN;
  return M * Math.pow(base, 1 / L);
}

export function buildWhoChartCurves(sex: Sex): ChartCurve[] {
  const ages = Array.from({ length: WHO_HCFA_AGE_MONTHS_MAX + 1 }, (_, i) => i);
  return CHART_PERCENTILE_Z.map(({ p, z }) => ({
    percentile: p,
    points: ages.map((ageMonths) => {
      const lms = lookupWhoHcfaLms(ageMonths, sex);
      return { ageMonths, headCm: lmsValueAtZ(lms, z) };
    }),
  }));
}

function formatPercentile(n: number): string {
  if (n < 0.1) return '<0.1';
  if (n > 99.9) return '>99.9';
  return n.toFixed(1);
}

function sourceLabel(standard: GrowthStandard): string {
  if (standard === 'cdc') return CDC_HCAGEINF_SOURCE;
  return WHO_HCFA_SOURCE;
}

export function calculateHeadCircumferencePercentile(
  input: HeadCircumferencePercentileMathInput,
): HeadCircumferencePercentileMathResult {
  const { ageMonths, sex, headCircCm } = input;
  if (!Number.isFinite(headCircCm) || !(headCircCm > 0)) {
    throw new Error('Head circumference must be a positive finite number.');
  }
  if (
    !Number.isFinite(ageMonths) ||
    ageMonths < WHO_HCFA_AGE_MONTHS_MIN ||
    ageMonths > WHO_HCFA_AGE_MONTHS_MAX
  ) {
    throw new Error(
      `Age must be between ${WHO_HCFA_AGE_MONTHS_MIN} and ${WHO_HCFA_AGE_MONTHS_MAX} months (birth to 5 years).`,
    );
  }

  const standard = selectGrowthStandard(ageMonths);
  let zScore: number;
  let medianHeadCm: number;

  if (standard === 'cdc') {
    const row = interpolateCdcHc(sex, ageMonths);
    medianHeadCm = row.M;
    zScore = lmsZScore(headCircCm, row as WhoBmiLms);
  } else {
    const lms = lookupWhoHcfaLms(ageMonths, sex);
    medianHeadCm = lms.M;
    zScore = whoAdjustedZScore(headCircCm, lms as WhoBmiLms);
  }

  const percentile = zToPercentile(zScore);
  if (!Number.isFinite(zScore) || !Number.isFinite(percentile)) {
    throw new Error('Unable to compute percentile for these inputs.');
  }

  const chartCurves = buildWhoChartCurves(sex);
  const rangeText = whoPercentileRangeText(percentile);

  return {
    ageMonths,
    sex,
    headCircCm,
    zScore,
    percentile,
    medianHeadCm,
    standard,
    sourceLabel: sourceLabel(standard),
    rangeText,
    formattedHeadCm: headCircCm.toFixed(1),
    formattedZScore: zScore.toFixed(2),
    formattedPercentile: formatPercentile(percentile),
    formattedMedian: medianHeadCm.toFixed(1),
    disclaimer: DISCLAIMER,
    chartCurves,
    accessibleChartSummary: `WHO head circumference-for-age chart (${sex}), age ${ageMonths.toFixed(1)} months, measurement ${headCircCm.toFixed(1)} cm at the ${formatPercentile(percentile)} percentile.`,
  };
}