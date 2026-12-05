import {
  DISCLAIMER,
  MODEL_NOTE,
  type DropChanceResult,
} from './types';

export function convertPercentageToProbability(percent: number): number {
  return percent / 100;
}

export function convertOneInNToProbability(n: number): number {
  if (!(n > 0) || !Number.isFinite(n)) return NaN;
  return 1 / n;
}

export function convertProbabilityToPercent(p: number): number {
  return p * 100;
}

export function convertProbabilityToOneInN(p: number): number | null {
  if (!(p > 0) || !(p <= 1) || !Number.isFinite(p)) return null;
  return 1 / p;
}

/** Numerically stable (1−p)^n for p in [0,1], n ≥ 0. */
export function powerOneMinusP(p: number, n: number): number {
  if (!(n >= 0) || !Number.isFinite(n) || !Number.isFinite(p)) return NaN;
  if (p <= 0) return 1;
  if (p >= 1) return n === 0 ? 1 : 0;
  if (n === 0) return 1;
  // exp(n * log1p(-p)) is stable for small p
  const logQ = Math.log1p(-p);
  if (!Number.isFinite(logQ)) return 0;
  return Math.exp(n * logQ);
}

export function calculateNoDropProbability(p: number, n: number): number {
  return powerOneMinusP(p, n);
}

export function calculateAtLeastOneDrop(p: number, n: number): number {
  if (p <= 0) return 0;
  if (p >= 1) return n > 0 ? 1 : 0;
  return 1 - powerOneMinusP(p, n);
}

export function calculateExactlyOneDrop(p: number, n: number): number {
  if (!(n >= 1) || !(p >= 0) || !(p <= 1)) return 0;
  if (p === 0) return 0;
  if (p === 1) return n === 1 ? 1 : 0;
  // n * p * (1-p)^(n-1)
  return n * p * powerOneMinusP(p, n - 1);
}

export function calculateExpectedDrops(p: number, n: number): number {
  return n * p;
}

/**
 * Minimum whole attempts so P(≥1) ≥ target.
 * n = ceil(ln(1−T) / ln(1−p))
 */
export function calculateRequiredRuns(
  p: number,
  targetProbability: number
): number | null {
  if (!(p > 0) || !(p <= 1) || !Number.isFinite(p)) return null;
  if (
    !(targetProbability >= 0) ||
    !(targetProbability <= 1) ||
    !Number.isFinite(targetProbability)
  ) {
    return null;
  }
  if (targetProbability === 0) return 0;
  if (p >= 1) return 1;
  if (targetProbability >= 1) return null; // unreachable unless p=1
  const logQ = Math.log1p(-p);
  const logRemain = Math.log1p(-targetProbability);
  if (!(logQ < 0) || !Number.isFinite(logRemain)) return null;
  const n = Math.ceil(logRemain / logQ - 1e-12);
  return Math.max(0, n);
}

export function formatProbabilityPercent(prob: number, digits = 2): string {
  if (!Number.isFinite(prob)) return '—';
  return (prob * 100).toFixed(digits);
}

export function generateDropChanceResult(args: {
  p: number;
  runs: number;
  chanceMode: DropChanceResult['chanceMode'];
  targetProbability: number | null;
}): DropChanceResult {
  const { p, runs } = args;
  const q = 1 - p;
  const noDrop = calculateNoDropProbability(p, runs);
  const atLeastOne = calculateAtLeastOneDrop(p, runs);
  const exactlyOne = calculateExactlyOneDrop(p, runs);
  const expected = calculateExpectedDrops(p, runs);

  let requiredRuns: number | null = null;
  let requiredRunsMeetsTarget: boolean | null = null;
  if (args.targetProbability != null) {
    requiredRuns = calculateRequiredRuns(p, args.targetProbability);
    if (requiredRuns != null) {
      requiredRunsMeetsTarget =
        calculateAtLeastOneDrop(p, requiredRuns) >=
        args.targetProbability - 1e-12;
    }
  }

  const pct = convertProbabilityToPercent(p);
  const oneIn = convertProbabilityToOneInN(p);

  const explanation = `There is approximately a ${formatProbabilityPercent(atLeastOne)}% chance of receiving the item at least once after ${runs} independent attempt${runs === 1 ? '' : 's'}. This is a probability, not a guarantee.`;

  return {
    p,
    q,
    runs,
    chanceMode: args.chanceMode,
    percentDisplay: pct,
    oneInNDisplay: oneIn,
    noDropProbability: noDrop,
    atLeastOneProbability: atLeastOne,
    exactlyOneProbability: exactlyOne,
    expectedDrops: expected,
    targetPercent:
      args.targetProbability != null
        ? args.targetProbability * 100
        : null,
    requiredRuns,
    requiredRunsMeetsTarget,
    explanation,
    summaryText: [
      `${formatProbabilityPercent(atLeastOne)}% ≥1 drop`,
      `${formatProbabilityPercent(p)}% × ${runs} runs`,
      requiredRuns != null ? `${requiredRuns} runs for target` : null,
    ]
      .filter(Boolean)
      .join(' · '),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DropChanceResult,
  pageUrl: string
): string {
  return [
    `At least once: ${formatProbabilityPercent(result.atLeastOneProbability)}%`,
    `No drop: ${formatProbabilityPercent(result.noDropProbability)}%`,
    `p=${formatProbabilityPercent(result.p)}% · n=${result.runs}`,
    `Expected drops: ${result.expectedDrops.toFixed(4)}`,
    result.requiredRuns != null
      ? `Required for ${formatProbabilityPercent((result.targetPercent ?? 0) / 100)}% target: ${result.requiredRuns}`
      : null,
    `P=1-(1-p)^n`,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
