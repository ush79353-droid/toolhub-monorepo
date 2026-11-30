import { pnorm } from './gaussian';
import { heightPercentile } from './height';
import type {
  BpCategory,
  BpComponentResult,
  PediatricBloodPressureResult,
  Sex,
} from './types';
import aapBoys from './data/aap2017-boys.json';
import aapGirls from './data/aap2017-girls.json';

export const AAP_AGE_MONTHS_MIN = 12;
export const AAP_AGE_MONTHS_MAX = 204; // 17 years
export const ADOLESCENT_AGE_MONTHS = 156; // 13 years

const HEIGHT_BINS = [5, 10, 25, 50, 75, 90, 95] as const;
const Z90 = 1.2815515655;
const Z95 = 1.644853627;

interface AapRow {
  age_months: number;
  sbp_mean: number;
  sbp_sd: number;
  dbp_mean: number;
  dbp_sd: number;
  height_percentile: number;
}

const SEVERITY: Record<BpCategory, number> = {
  normal: 0,
  elevated: 1,
  stage1: 2,
  stage2: 3,
};

function worse(a: BpCategory, b: BpCategory): BpCategory {
  return SEVERITY[a] >= SEVERITY[b] ? a : b;
}

export function inchesToCm(inches: number): number {
  return inches * 2.54;
}

export function ageToMonths(age: number, unit: 'mos' | 'years'): number {
  return unit === 'years' ? age * 12 : age;
}

export function nearestHeightBin(percentile: number): number {
  let best: number = HEIGHT_BINS[0]!;
  let bestDist = Math.abs(percentile - best);
  for (let i = 1; i < HEIGHT_BINS.length; i++) {
    const bin = HEIGHT_BINS[i]!;
    const dist = Math.abs(percentile - bin);
    if (dist < bestDist) {
      best = bin;
      bestDist = dist;
    }
  }
  return best;
}

function interpolateRows(lo: AapRow, hi: AapRow, ageMonths: number): AapRow {
  const denom = hi.age_months - lo.age_months;
  if (denom === 0) return lo;
  const t = (ageMonths - lo.age_months) / denom;
  return {
    age_months: ageMonths,
    sbp_mean: lo.sbp_mean + t * (hi.sbp_mean - lo.sbp_mean),
    sbp_sd: lo.sbp_sd + t * (hi.sbp_sd - lo.sbp_sd),
    dbp_mean: lo.dbp_mean + t * (hi.dbp_mean - lo.dbp_mean),
    dbp_sd: lo.dbp_sd + t * (hi.dbp_sd - lo.dbp_sd),
    height_percentile: lo.height_percentile,
  };
}

function lookupWithInterpolation(
  rows: readonly AapRow[],
  ageMonths: number,
): AapRow {
  if (rows.length === 1) return rows[0]!;
  if (ageMonths <= rows[0]!.age_months) return rows[0]!;
  if (ageMonths >= rows[rows.length - 1]!.age_months) {
    return rows[rows.length - 1]!;
  }
  let lo = 0;
  for (let i = 1; i < rows.length; i++) {
    if (rows[i]!.age_months <= ageMonths) lo = i;
    else break;
  }
  const hi = Math.min(lo + 1, rows.length - 1);
  if (rows[lo]!.age_months === ageMonths) return rows[lo]!;
  return interpolateRows(rows[lo]!, rows[hi]!, ageMonths);
}

function gaussianParams(
  sex: Sex,
  ageMonths: number,
  heightBin: number,
): { sbpMean: number; sbpSd: number; dbpMean: number; dbpSd: number } {
  const data = (sex === 'male' ? aapBoys : aapGirls) as AapRow[];
  const filtered = data.filter((r) => r.height_percentile === heightBin);
  const row = lookupWithInterpolation(filtered, ageMonths);
  return {
    sbpMean: row.sbp_mean,
    sbpSd: row.sbp_sd,
    dbpMean: row.dbp_mean,
    dbpSd: row.dbp_sd,
  };
}

function refs(mean: number, sd: number) {
  return {
    p50: Math.round(mean * 10) / 10,
    p90: Math.round((mean + Z90 * sd) * 10) / 10,
    p95: Math.round((mean + Z95 * sd) * 10) / 10,
  };
}

function percentileFromGaussian(bp: number, mean: number, sd: number): number {
  if (sd <= 0) return bp >= mean ? 100 : 0;
  return pnorm((bp - mean) / sd) * 100;
}

function classifyChild(
  percentile: number,
  observed: number,
  p95: number,
  isSystolic: boolean,
): BpCategory {
  if (observed >= p95 + 12) return 'stage2';
  if (percentile >= 95) return 'stage1';
  if (percentile >= 90) return 'elevated';
  if (isSystolic && observed >= 120) return 'elevated';
  if (!isSystolic && observed >= 80) return 'elevated';
  return 'normal';
}

function classifyAdolescent(value: number, type: 'sbp' | 'dbp'): BpCategory {
  if (type === 'sbp') {
    if (value >= 140) return 'stage2';
    if (value >= 130) return 'stage1';
    if (value >= 120) return 'elevated';
    return 'normal';
  }
  if (value >= 90) return 'stage2';
  if (value >= 80) return 'stage1';
  return 'normal';
}

export interface PediatricBpNumericInput {
  ageMonths: number;
  sex: Sex;
  heightCm: number;
  systolic: number;
  diastolic: number;
}

export function calculatePediatricBloodPressure(
  input: PediatricBpNumericInput,
): PediatricBloodPressureResult {
  const { ageMonths, sex, heightCm, systolic, diastolic } = input;
  const htPct = heightPercentile(sex, ageMonths, heightCm);
  const heightBin = nearestHeightBin(htPct);
  const g = gaussianParams(sex, ageMonths, heightBin);
  const sbpRefs = refs(g.sbpMean, g.sbpSd);
  const dbpRefs = refs(g.dbpMean, g.dbpSd);
  const sbpPct = percentileFromGaussian(systolic, g.sbpMean, g.sbpSd);
  const dbpPct = percentileFromGaussian(diastolic, g.dbpMean, g.dbpSd);

  const isAdolescent = ageMonths >= ADOLESCENT_AGE_MONTHS;
  const sbpCat = isAdolescent
    ? classifyAdolescent(systolic, 'sbp')
    : classifyChild(sbpPct, systolic, sbpRefs.p95, true);
  const dbpCat = isAdolescent
    ? classifyAdolescent(diastolic, 'dbp')
    : classifyChild(dbpPct, diastolic, dbpRefs.p95, false);

  const systolicResult: BpComponentResult = {
    valueMmHg: systolic,
    percentile: Math.round(sbpPct * 10) / 10,
    p50: sbpRefs.p50,
    p90: sbpRefs.p90,
    p95: sbpRefs.p95,
    p95Plus12: Math.round((sbpRefs.p95 + 12) * 10) / 10,
    category: sbpCat,
  };
  const diastolicResult: BpComponentResult = {
    valueMmHg: diastolic,
    percentile: Math.round(dbpPct * 10) / 10,
    p50: dbpRefs.p50,
    p90: dbpRefs.p90,
    p95: dbpRefs.p95,
    p95Plus12: Math.round((dbpRefs.p95 + 12) * 10) / 10,
    category: dbpCat,
  };

  return {
    ageMonths,
    heightCm,
    heightPercentile: Math.round(htPct * 10) / 10,
    heightBin,
    systolic: systolicResult,
    diastolic: diastolicResult,
    overallCategory: worse(sbpCat, dbpCat),
    classificationMethod: isAdolescent ? 'absolute' : 'percentile',
    referenceVersion: 'AAP 2017 (Flynn et al.) Tables 4–5; CDC 2000 height LMS',
    methodNote:
      'Height → CDC percentile, then nearest AAP height column (5/10/25/50/75/90/95). Age interpolated between whole-year table rows. SBP/DBP percentiles from Gaussian (μ,σ) fitted to P50/P90/P95. Ages ≥13 y use absolute AAP adolescent cutoffs for category; percentiles still shown.',
    disclaimer:
      'Educational estimate only — not a diagnosis. Confirm with a clinician using repeated, correctly sized cuff measurements.',
  };
}
