/**
 * Average Percentage Calculator — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AveragePercentageMode,
  type AveragePercentageResult,
  type DecimalPrecision,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatPercent(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded.toFixed(precision);
}

export function isValidPercentage(
  value: number,
  allowOver100: boolean,
): boolean {
  if (!Number.isFinite(value) || value < 0) return false;
  if (!allowOver100 && value > 100) return false;
  return true;
}

export function isValidWeight(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

/** Simple average = ΣP / n */
export function calculateAveragePercentage(
  percentages: readonly number[],
): number | null {
  if (percentages.length < 2) return null;
  if (!percentages.every((p) => Number.isFinite(p))) return null;
  const sum = percentages.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(sum)) return null;
  return sum / percentages.length;
}

/** Weighted average = Σ(P×W) / ΣW */
export function calculateWeightedAveragePercentage(
  percentages: readonly number[],
  weights: readonly number[],
): number | null {
  if (percentages.length < 2 || percentages.length !== weights.length) {
    return null;
  }
  if (
    !percentages.every((p) => Number.isFinite(p)) ||
    !weights.every((w) => Number.isFinite(w) && w >= 0)
  ) {
    return null;
  }
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  if (!(totalWeight > 0)) return null;
  let weightedSum = 0;
  for (let i = 0; i < percentages.length; i++) {
    weightedSum += percentages[i]! * weights[i]!;
  }
  if (!Number.isFinite(weightedSum)) return null;
  return weightedSum / totalWeight;
}

/** Percentage-point difference ΔP = P2 − P1 */
export function calculatePercentagePointDifference(
  p1: number,
  p2: number,
): number | null {
  if (!Number.isFinite(p1) || !Number.isFinite(p2)) return null;
  return p2 - p1;
}

/** Percentage change = ((P2 − P1) / P1) × 100 */
export function calculatePercentageChange(
  p1: number,
  p2: number,
): number | null {
  if (!Number.isFinite(p1) || !Number.isFinite(p2) || p1 === 0) return null;
  return ((p2 - p1) / p1) * 100;
}

export function buildAveragePercentageResult(args: {
  mode: AveragePercentageMode;
  percentages: readonly number[];
  weights?: readonly number[];
  precision: DecimalPrecision;
}): AveragePercentageResult | null {
  const { mode, percentages, precision } = args;
  if (percentages.length < 2) return null;

  const sum = percentages.reduce((a, b) => a + b, 0);
  const count = percentages.length;

  if (mode === 'simple') {
    const average = calculateAveragePercentage(percentages);
    if (average == null) return null;
    const formattedAverage = formatPercent(average, precision);
    const formattedSum = formatPercent(sum, precision);
    const list = percentages.map((p) => formatPercent(p, precision)).join(' + ');
    const formulaText = `(${list}) / ${count}`;
    const breakdownLines = [
      `Percentages: ${percentages.map((p) => `${formatPercent(p, precision)}%`).join(', ')}`,
      `Total percentages: ${formattedSum}`,
      `Number of values: ${count}`,
      `Average: ${formulaText}`,
      `Final result: ${formattedAverage}%`,
    ];
    return {
      mode,
      average,
      formattedAverage,
      count,
      sum,
      formattedSum,
      weightedSum: null,
      formattedWeightedSum: null,
      totalWeight: null,
      formattedTotalWeight: null,
      formulaText,
      breakdownLines,
      explanation: `Average = ${formulaText} = ${formattedAverage}%.`,
    };
  }

  const weights = args.weights;
  if (!weights || weights.length !== percentages.length) return null;
  const average = calculateWeightedAveragePercentage(percentages, weights);
  if (average == null) return null;

  let weightedSum = 0;
  for (let i = 0; i < percentages.length; i++) {
    weightedSum += percentages[i]! * weights[i]!;
  }
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const formattedAverage = formatPercent(average, precision);
  const formattedSum = formatPercent(sum, precision);
  const formattedWeightedSum = formatPercent(weightedSum, precision);
  const formattedTotalWeight = formatPercent(totalWeight, precision);
  const productParts = percentages
    .map(
      (p, i) =>
        `${formatPercent(p, precision)} × ${formatPercent(weights[i]!, precision)}`,
    )
    .join(' + ');
  const formulaText = `(${productParts}) / ${formattedTotalWeight}`;
  const breakdownLines = [
    `Percentages: ${percentages.map((p) => `${formatPercent(p, precision)}%`).join(', ')}`,
    `Weights: ${weights.map((w) => formatPercent(w, precision)).join(', ')}`,
    `Weighted sum: ${formattedWeightedSum}`,
    `Total weight: ${formattedTotalWeight}`,
    `Weighted average: ${formulaText}`,
    `Final result: ${formattedAverage}%`,
  ];
  return {
    mode,
    average,
    formattedAverage,
    count,
    sum,
    formattedSum,
    weightedSum,
    formattedWeightedSum,
    totalWeight,
    formattedTotalWeight,
    formulaText,
    breakdownLines,
    explanation: `Weighted average = ${formulaText} = ${formattedAverage}%.`,
  };
}

export function formatResultSummary(
  result: AveragePercentageResult,
  pageUrl: string,
): string {
  return [
    `Average percentage: ${result.formattedAverage}%`,
    ...result.breakdownLines,
    result.explanation,
    pageUrl,
  ].join('\n');
}
