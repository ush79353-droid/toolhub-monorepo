/**
 * Doubling Time — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  periodUnit,
  type DecimalPrecision,
  type DoublingTimeResult,
  type GrowthModel,
  type GrowthPeriod,
  type ProjectionPoint,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function formatFixed(
  value: number,
  precision: DecimalPrecision,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** precision;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  const normalized = Object.is(rounded, -0) ? 0 : rounded;
  return normalized.toFixed(precision);
}

/** Discrete compound: t = ln(2) / ln(1+r), r > 0 decimal. */
export function calculateDoublingTime(rateDecimal: number): number | null {
  if (!Number.isFinite(rateDecimal) || !(rateDecimal > 0)) return null;
  const base = 1 + rateDecimal;
  if (!(base > 1) || !Number.isFinite(base)) return null;
  const t = Math.LN2 / Math.log(base);
  return Number.isFinite(t) && t > 0 ? t : null;
}

/** Continuous: t = ln(2) / r, r > 0. */
export function calculateContinuousDoublingTime(
  rateDecimal: number,
): number | null {
  if (!Number.isFinite(rateDecimal) || !(rateDecimal > 0)) return null;
  const t = Math.LN2 / rateDecimal;
  return Number.isFinite(t) && t > 0 ? t : null;
}

/** Discrete reverse: r = 2^(1/t) − 1 */
export function calculateGrowthRateFromDoublingTime(
  doublingPeriods: number,
): number | null {
  if (!Number.isFinite(doublingPeriods) || !(doublingPeriods > 0)) return null;
  const r = 2 ** (1 / doublingPeriods) - 1;
  return Number.isFinite(r) && r > 0 ? r : null;
}

/** Continuous reverse: r = ln(2) / t */
export function calculateContinuousGrowthRateFromDoublingTime(
  doublingPeriods: number,
): number | null {
  if (!Number.isFinite(doublingPeriods) || !(doublingPeriods > 0)) return null;
  const r = Math.LN2 / doublingPeriods;
  return Number.isFinite(r) && r > 0 ? r : null;
}

export function projectAmount(args: {
  initial: number;
  rateDecimal: number;
  time: number;
  model: GrowthModel;
}): number | null {
  const { initial, rateDecimal, time, model } = args;
  if (
    !Number.isFinite(initial) ||
    !Number.isFinite(rateDecimal) ||
    !Number.isFinite(time) ||
    !(initial > 0) ||
    time < 0
  ) {
    return null;
  }
  if (model === 'continuous') {
    const v = initial * Math.exp(rateDecimal * time);
    return Number.isFinite(v) ? v : null;
  }
  const v = initial * (1 + rateDecimal) ** time;
  return Number.isFinite(v) ? v : null;
}

export function buildProjectionPoints(args: {
  initial: number;
  rateDecimal: number;
  doublingTime: number;
  model: GrowthModel;
  samples?: number;
}): ProjectionPoint[] {
  const { initial, rateDecimal, doublingTime, model } = args;
  const samples = args.samples ?? 40;
  const end = doublingTime * 1.15;
  const points: ProjectionPoint[] = [];
  for (let i = 0; i <= samples; i++) {
    const time = (end * i) / samples;
    const amount = projectAmount({
      initial,
      rateDecimal,
      time,
      model,
    });
    if (amount == null) continue;
    points.push({ time, amount });
  }
  // Ensure exact doubling point is present
  const atDouble = projectAmount({
    initial,
    rateDecimal,
    time: doublingTime,
    model,
  });
  if (atDouble != null) {
    points.push({ time: doublingTime, amount: atDouble });
    points.sort((a, b) => a.time - b.time);
  }
  return points;
}

export function snapshotProjections(args: {
  initial: number;
  rateDecimal: number;
  doublingTime: number;
  model: GrowthModel;
}): ProjectionPoint[] {
  const times = [0, 1, 2, 5, args.doublingTime].filter(
    (t, i, arr) => t >= 0 && arr.indexOf(t) === i,
  );
  return times
    .map((time) => {
      const amount = projectAmount({
        initial: args.initial,
        rateDecimal: args.rateDecimal,
        time,
        model: args.model,
      });
      return amount == null ? null : { time, amount };
    })
    .filter((p): p is ProjectionPoint => p != null);
}

export function buildDoublingTimeResult(args: {
  mode: DoublingTimeResult['mode'];
  model: GrowthModel;
  period: GrowthPeriod;
  growthRateDecimal: number;
  doublingTime: number;
  initialAmount: number;
  precision: DecimalPrecision;
}): DoublingTimeResult | null {
  const {
    mode,
    model,
    period,
    growthRateDecimal,
    doublingTime,
    initialAmount,
    precision,
  } = args;

  if (!(growthRateDecimal > 0) || !(doublingTime > 0) || !(initialAmount > 0)) {
    return null;
  }

  const growthRatePercent = growthRateDecimal * 100;
  const formattedGrowthRatePercent = formatFixed(growthRatePercent, precision);
  const formattedDoublingTime = formatFixed(doublingTime, precision);
  const unit = periodUnit(period);
  const amountAtDouble =
    projectAmount({
      initial: initialAmount,
      rateDecimal: growthRateDecimal,
      time: doublingTime,
      model,
    }) ?? initialAmount * 2;

  const steps =
    mode === 'doubling-time'
      ? model === 'discrete'
        ? [
            `Step 1: Convert growth rate to decimal. r = ${formattedGrowthRatePercent}/100 = ${growthRateDecimal}`,
            `Step 2: Discrete formula t = ln(2) / ln(1+r)`,
            `Step 3: t = ln(2) / ln(${1 + growthRateDecimal})`,
            `Step 4: t ≈ ${formattedDoublingTime} ${unit}`,
          ]
        : [
            `Step 1: Convert growth rate to decimal. r = ${formattedGrowthRatePercent}/100 = ${growthRateDecimal}`,
            `Step 2: Continuous formula t = ln(2) / r`,
            `Step 3: t = ln(2) / ${growthRateDecimal}`,
            `Step 4: t ≈ ${formattedDoublingTime} ${unit}`,
          ]
      : model === 'discrete'
        ? [
            `Step 1: Known doubling time t = ${formattedDoublingTime} ${unit}`,
            `Step 2: Discrete reverse r = 2^(1/t) − 1`,
            `Step 3: r = 2^(1/${formattedDoublingTime}) − 1 ≈ ${growthRateDecimal}`,
            `Step 4: Growth rate ≈ ${formattedGrowthRatePercent}% per ${unit.replace(/s$/, '')}`,
          ]
        : [
            `Step 1: Known doubling time t = ${formattedDoublingTime} ${unit}`,
            `Step 2: Continuous reverse r = ln(2) / t`,
            `Step 3: r = ln(2) / ${formattedDoublingTime} ≈ ${growthRateDecimal}`,
            `Step 4: Growth rate ≈ ${formattedGrowthRatePercent}% per ${unit.replace(/s$/, '')}`,
          ];

  const explanation =
    mode === 'doubling-time'
      ? `At ${formattedGrowthRatePercent}% per ${unit.replace(/s$/, '')} (${model}), doubling time ≈ ${formattedDoublingTime} ${unit}.`
      : `To double in ${formattedDoublingTime} ${unit} (${model}), required growth ≈ ${formattedGrowthRatePercent}% per ${unit.replace(/s$/, '')}.`;

  return {
    mode,
    model,
    period,
    periodUnit: unit,
    growthRateDecimal,
    growthRatePercent,
    formattedGrowthRatePercent,
    doublingTime,
    formattedDoublingTime,
    initialAmount,
    amountAtDouble,
    projections: snapshotProjections({
      initial: initialAmount,
      rateDecimal: growthRateDecimal,
      doublingTime,
      model,
    }),
    chartPoints: buildProjectionPoints({
      initial: initialAmount,
      rateDecimal: growthRateDecimal,
      doublingTime,
      model,
    }),
    steps,
    explanation,
  };
}

export function formatResultSummary(
  result: DoublingTimeResult,
  pageUrl: string,
): string {
  return [
    result.explanation,
    `Growth rate: ${result.formattedGrowthRatePercent}%`,
    `Doubling time: ${result.formattedDoublingTime} ${result.periodUnit}`,
    `Initial amount: ${result.initialAmount}`,
    `Amount at double ≈ ${formatFixed(result.amountAtDouble, 2)}`,
    ...result.steps,
    pageUrl,
  ].join('\n');
}
