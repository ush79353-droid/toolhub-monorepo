/**
 * Amdahl's Law — pure engine (no React / HTTP / Mongo).
 *
 * S(N) = 1 / ((1−P) + P/N)
 * Smax = 1/(1−P) when P < 1; unbounded when P = 1
 * Tnew = T₀ / S(N)
 * Time reduction % = ((T₀ − Tnew)/T₀)×100
 * Performance improvement % = (S(N) − 1)×100
 * Sequential opt: Tnew = T₀ × ((1−P)/K + P/N)
 * Multi-portion: S = 1 / (Sf + Σ Pi/Ni), Sf + Σ Pi = 1
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AmdahlResult,
  type TimeUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function calculateSequentialFraction(parallelFraction: number): number {
  return clean(1 - parallelFraction);
}

export function calculateParallelFraction(sequentialFraction: number): number {
  return clean(1 - sequentialFraction);
}

/** Standard Amdahl speedup S(N). */
export function calculateAmdahlsSpeedup(
  parallelFraction: number,
  processors: number
): number {
  const p = parallelFraction;
  const n = processors;
  if (!(n > 0) || !Number.isFinite(n) || !Number.isFinite(p)) return NaN;
  if (p < 0 || p > 1) return NaN;
  const denom = 1 - p + p / n;
  if (!(denom > 0) || !Number.isFinite(denom)) return NaN;
  return clean(1 / denom);
}

/**
 * Maximum theoretical speedup as N → ∞.
 * Returns null when P = 1 (unbounded).
 */
export function calculateMaximumSpeedup(
  parallelFraction: number
): number | null {
  if (!Number.isFinite(parallelFraction)) return NaN;
  if (parallelFraction < 0 || parallelFraction > 1) return NaN;
  if (parallelFraction === 1) return null; // unbounded
  if (parallelFraction === 0) return 1;
  const sf = 1 - parallelFraction;
  return clean(1 / sf);
}

export function calculateImprovedExecutionTime(
  originalTime: number,
  speedup: number
): number {
  if (!(originalTime > 0) || !(speedup > 0) || !Number.isFinite(speedup)) {
    return NaN;
  }
  return clean(originalTime / speedup);
}

export function calculateTimeReduction(
  originalTime: number,
  improvedTime: number
): number {
  if (!(originalTime > 0) || !Number.isFinite(improvedTime)) return NaN;
  return clean(((originalTime - improvedTime) / originalTime) * 100);
}

export function calculatePerformanceImprovement(speedup: number): number {
  if (!(speedup > 0) || !Number.isFinite(speedup)) return NaN;
  return clean((speedup - 1) * 100);
}

/**
 * Normalized new time fraction and absolute time after sequential optimization K
 * and parallelization on N processors.
 * Tnew/T0 = (1−P)/K + P/N
 */
export function calculateSequentialOptimization(opts: {
  parallelFraction: number;
  processors: number;
  seqOptFactor: number;
  originalTime: number;
}): {
  normalizedTime: number;
  improvedTime: number;
  speedup: number;
} {
  const { parallelFraction: p, processors: n, seqOptFactor: k, originalTime } =
    opts;
  const normalized = clean((1 - p) / k + p / n);
  const improvedTime = clean(originalTime * normalized);
  const speedup = normalized > 0 ? clean(1 / normalized) : NaN;
  return { normalizedTime: normalized, improvedTime, speedup };
}

/**
 * Multi-portion extension:
 * S = 1 / (Sf + Σ Pi/Ni) where Sf + Σ Pi = 1.
 */
export function calculateMultipleParallelizableSubtasks(opts: {
  portions: readonly { p: number; n: number }[];
}): {
  sequentialFraction: number;
  speedup: number;
  parallelSum: number;
} {
  const parallelSum = clean(
    opts.portions.reduce((acc, row) => acc + row.p, 0)
  );
  const sequentialFraction = clean(1 - parallelSum);
  let sumTerms = sequentialFraction;
  for (const row of opts.portions) {
    sumTerms += row.p / row.n;
  }
  sumTerms = clean(sumTerms);
  const speedup = sumTerms > 0 ? clean(1 / sumTerms) : NaN;
  return { sequentialFraction, speedup, parallelSum };
}

export function formatSpeedup(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (Number.isInteger(n)) return `${n}×`;
  const s = Number(n.toPrecision(8));
  return `${s}×`;
}

export function formatMaxSpeedup(n: number | null): string {
  if (n === null) return '∞ (unbounded)';
  if (!Number.isFinite(n)) return '—';
  return formatSpeedup(n);
}

export function formatTimeValue(n: number, unit: TimeUnit): string {
  if (!Number.isFinite(n)) return '—';
  const s = Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(10)));
  return `${s} ${unit}`;
}

export function formatPercent(n: number): string {
  if (!Number.isFinite(n)) return '—';
  const s = Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(8)));
  return `${s}%`;
}

export function generateAmdahlResult(opts: {
  parallelFraction: number;
  processors: number;
  originalTime: number;
  timeUnit: TimeUnit;
  seqOptEnabled: boolean;
  seqOptFactor: number;
  multiEnabled: boolean;
  portions: readonly { p: number; n: number }[];
}): AmdahlResult {
  const {
    parallelFraction,
    processors,
    originalTime,
    timeUnit,
    seqOptEnabled,
    seqOptFactor,
    multiEnabled,
    portions,
  } = opts;

  const sequentialFraction = calculateSequentialFraction(parallelFraction);
  const speedup = calculateAmdahlsSpeedup(parallelFraction, processors);
  const maxSpeedup = calculateMaximumSpeedup(parallelFraction);
  const improvedTime = calculateImprovedExecutionTime(originalTime, speedup);
  const timeReductionPercent = calculateTimeReduction(
    originalTime,
    improvedTime
  );
  const performanceImprovementPercent =
    calculatePerformanceImprovement(speedup);

  let seqOptNormalizedTime: number | null = null;
  let seqOptImprovedTime: number | null = null;
  let seqOptSpeedup: number | null = null;
  if (seqOptEnabled) {
    const so = calculateSequentialOptimization({
      parallelFraction,
      processors,
      seqOptFactor,
      originalTime,
    });
    seqOptNormalizedTime = so.normalizedTime;
    seqOptImprovedTime = so.improvedTime;
    seqOptSpeedup = so.speedup;
  }

  let multiSpeedup: number | null = null;
  let multiSequentialFraction: number | null = null;
  if (multiEnabled && portions.length > 0) {
    const multi = calculateMultipleParallelizableSubtasks({ portions });
    multiSpeedup = multi.speedup;
    multiSequentialFraction = multi.sequentialFraction;
  }

  const displaySpeedup = formatSpeedup(speedup);
  const displayMaxSpeedup = formatMaxSpeedup(maxSpeedup);
  const displayImprovedTime = formatTimeValue(improvedTime, timeUnit);
  const displayTimeReduction = formatPercent(timeReductionPercent);
  const displayPerfImprovement = formatPercent(
    performanceImprovementPercent
  );

  const lines = [
    `Amdahl's Law`,
    `P (parallel) = ${parallelFraction}`,
    `Sf (sequential) = ${sequentialFraction}`,
    `N (processors) = ${processors}`,
    `Speedup S(N) = ${displaySpeedup}`,
    `Max speedup = ${displayMaxSpeedup}`,
    `Original time = ${formatTimeValue(originalTime, timeUnit)}`,
    `Improved time = ${displayImprovedTime}`,
    `Time reduction = ${displayTimeReduction}`,
    `Performance improvement = ${displayPerfImprovement}`,
  ];
  if (
    seqOptEnabled &&
    seqOptImprovedTime != null &&
    seqOptSpeedup != null
  ) {
    lines.push(
      `Sequential opt K=${seqOptFactor}: Tnew=${formatTimeValue(seqOptImprovedTime, timeUnit)}, S=${formatSpeedup(seqOptSpeedup)}`
    );
  }
  if (multiEnabled && multiSpeedup != null) {
    lines.push(
      `Multi-portion speedup = ${formatSpeedup(multiSpeedup)} (Sf=${multiSequentialFraction})`
    );
  }

  return {
    parallelFraction,
    sequentialFraction,
    processors,
    speedup,
    maxSpeedup,
    originalTime,
    timeUnit,
    improvedTime,
    timeReductionPercent,
    performanceImprovementPercent,
    seqOptEnabled,
    seqOptFactor,
    seqOptNormalizedTime,
    seqOptImprovedTime,
    seqOptSpeedup,
    multiEnabled,
    multiSpeedup,
    multiSequentialFraction,
    displaySpeedup,
    displayMaxSpeedup,
    displayImprovedTime,
    displayTimeReduction,
    displayPerfImprovement,
    summaryText: lines.join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AmdahlResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
