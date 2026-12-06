/**
 * IQ percentile under a Gaussian IQ model with fixed mean μ = 100.
 *
 * z = (x − μ) / σ
 * percentile = 100 × Φ(z)
 *
 * Φ is the standard normal cumulative distribution function, computed via erf
 * (Abramowitz & Stegun, Handbook of Mathematical Functions, 7.1.26).
 *
 * σ = 15 matches the common Wechsler / Stanford-Binet scaling convention;
 * σ = 16 matches the Cattell Culture Fair III scaling convention.
 *
 * This is a theoretical distribution conversion only — not an IQ test, clinical
 * assessment, or population norm for any specific instrument.
 *
 * References: Wechsler, D. (2008). WAIS-IV Technical and Interpretive Manual;
 * standard normal distribution (Gaussian) probability model.
 */

export const IQ_MEAN = 100;

export const IQ_SCORE_MIN = 40;
export const IQ_SCORE_MAX = 200;

export type IqStandardDeviation = 15 | 16;

export const SD_OPTIONS: readonly {
  value: IqStandardDeviation;
  label: string;
  hint: string;
}[] = [
  {
    value: 15,
    label: '15',
    hint: 'Wechsler, Stanford-Binet',
  },
  {
    value: 16,
    label: '16',
    hint: 'Cattell Culture Fair',
  },
];

export interface ChartPoint {
  iq: number;
  density: number;
}

export interface IqPercentileMathInput {
  iqScore: number;
  standardDeviation: IqStandardDeviation;
}

export interface IqPercentileMathResult {
  iqScore: number;
  mean: number;
  standardDeviation: IqStandardDeviation;
  zScore: number;
  percentile: number;
  formattedPercentile: string;
  formattedZScore: string;
  explanationSentence: string;
  chartXMin: number;
  chartXMax: number;
  chartCurve: ChartPoint[];
  accessibleChartSummary: string;
  methodNote: string;
  disclaimer: string;
}

export const METHOD_NOTE =
  'Percentile = 100 × Φ((IQ − 100) / σ) where Φ is the standard normal CDF.';

export const DISCLAIMER =
  'Educational theoretical conversion on a normal IQ model (μ = 100). Real test scores depend on the instrument, edition, and normative sample. This tool does not measure intelligence, establish diagnosis, or replace qualified psychological assessment.';

function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y =
    1 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

/** Standard normal CDF Φ(z). */
export function standardNormalCdf(z: number): number {
  if (!Number.isFinite(z)) return Number.NaN;
  if (z === 0) return 0.5;
  if (z <= -8) return 0;
  if (z >= 8) return 1;
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export function iqZScore(
  iqScore: number,
  standardDeviation: number,
  mean: number = IQ_MEAN,
): number {
  if (!Number.isFinite(iqScore) || !(standardDeviation > 0)) return Number.NaN;
  return (iqScore - mean) / standardDeviation;
}

export function iqPercentileFromZ(z: number): number {
  return 100 * standardNormalCdf(z);
}

export function normalPdfAtIq(
  iq: number,
  standardDeviation: number,
  mean: number = IQ_MEAN,
): number {
  if (!Number.isFinite(iq) || !(standardDeviation > 0)) return Number.NaN;
  const z = (iq - mean) / standardDeviation;
  const coef = 1 / (standardDeviation * Math.sqrt(2 * Math.PI));
  return coef * Math.exp(-0.5 * z * z);
}

export function chartDomain(
  standardDeviation: number,
  mean: number = IQ_MEAN,
): { min: number; max: number } {
  const span = 3.5 * standardDeviation;
  return {
    min: Math.round(mean - span),
    max: Math.round(mean + span),
  };
}

export function buildNormalCurve(
  standardDeviation: IqStandardDeviation,
  mean: number = IQ_MEAN,
  steps = 120,
): ChartPoint[] {
  const { min, max } = chartDomain(standardDeviation, mean);
  const points: ChartPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const iq = min + t * (max - min);
    points.push({
      iq,
      density: normalPdfAtIq(iq, standardDeviation, mean),
    });
  }
  return points;
}

function trimTrailingZeros(s: string): string {
  return s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
}

function formatPercentileValue(percentile: number): string {
  if (percentile < 0.0001) return '<0.0001';
  if (percentile > 99.9999) return '>99.9999';
  const rounded = Math.round(percentile * 10000) / 10000;
  return trimTrailingZeros(rounded.toFixed(4));
}

function formatSharePercent(percentile: number): string {
  const atOrBelow = Math.min(100, Math.max(0, percentile));
  if (atOrBelow >= 99.995) return 'almost all';
  if (atOrBelow <= 0.005) return 'almost none';
  return `approximately ${formatPercentileValue(atOrBelow)}%`;
}

export function explanationSentence(
  iqScore: number,
  percentile: number,
): string {
  const share = formatSharePercent(percentile);
  return `${share} of people in this theoretical normal model score at or below IQ ${formatIq(iqScore)}.`;
}

export function formatIq(iq: number): string {
  const rounded = Math.round(iq * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
}

export function calculateIqPercentile(
  input: IqPercentileMathInput,
): IqPercentileMathResult {
  const { iqScore, standardDeviation } = input;
  if (
    !Number.isFinite(iqScore) ||
    iqScore < IQ_SCORE_MIN ||
    iqScore > IQ_SCORE_MAX
  ) {
    throw new Error(
      `IQ score must be between ${IQ_SCORE_MIN} and ${IQ_SCORE_MAX}.`,
    );
  }

  const zScore = iqZScore(iqScore, standardDeviation);
  const percentile = iqPercentileFromZ(zScore);
  if (!Number.isFinite(zScore) || !Number.isFinite(percentile)) {
    throw new Error('Unable to compute percentile for these inputs.');
  }

  const { min: chartXMin, max: chartXMax } = chartDomain(standardDeviation);
  const chartCurve = buildNormalCurve(standardDeviation);
  const formattedPercentile = formatPercentileValue(percentile);

  return {
    iqScore,
    mean: IQ_MEAN,
    standardDeviation,
    zScore,
    percentile,
    formattedPercentile,
    formattedZScore: zScore.toFixed(2),
    explanationSentence: explanationSentence(iqScore, percentile),
    chartXMin,
    chartXMax,
    chartCurve,
    accessibleChartSummary: `Normal IQ model (mean ${IQ_MEAN}, SD ${standardDeviation}): IQ ${formatIq(iqScore)} is near the ${formattedPercentile}th percentile; red shading shows the area at or below this score.`,
    methodNote: METHOD_NOTE,
    disclaimer: DISCLAIMER,
  };
}