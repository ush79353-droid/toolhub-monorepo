import {
  DISCLAIMER,
  MODEL_NOTE,
  STRATEGY_OPTIONS,
  type DatingTheoryResult,
  type StrategyMode,
} from './types';

/** Euler's number for optimal threshold ≈ n/e. */
export const E = Math.E;
export const ONE_OVER_E = 1 / E;
export const ASYMPTOTIC_PERCENT = ONE_OVER_E * 100;

/**
 * Optimal integer rejection count: ⌊n/e⌋, clamped to [0, n−1].
 * For n = 1, r = 0 (select the only candidate).
 */
export function calculateOptimalRejectionCount(n: number): number {
  if (!Number.isInteger(n) || n < 1) {
    throw new Error('n must be a positive integer.');
  }
  if (n === 1) return 0;
  const r = Math.floor(n / E);
  return Math.min(Math.max(r, 0), n - 1);
}

export function calculateSelectionThreshold(rejectCount: number): number {
  return rejectCount + 1;
}

/**
 * Exact P(r,n) of selecting the overall best under classic strategy.
 * For r = 0: always pick candidate 1 → P = 1/n.
 * For r ≥ 1: P = (r/n) Σ_{k=r+1}^{n} 1/(k−1)
 */
export function calculateSelectionProbability(
  rejectCount: number,
  n: number
): number {
  if (!Number.isInteger(n) || n < 1) {
    throw new Error('n must be a positive integer.');
  }
  if (!Number.isInteger(rejectCount) || rejectCount < 0 || rejectCount >= n) {
    throw new Error('rejectCount must satisfy 0 ≤ r < n.');
  }
  if (rejectCount === 0) return 1 / n;

  let sum = 0;
  for (let k = rejectCount + 1; k <= n; k++) {
    sum += 1 / (k - 1);
  }
  return (rejectCount / n) * sum;
}

export function rejectCountFromPercent(n: number, percent: number): number {
  if (!(percent >= 0) || !(percent <= 100) || !Number.isFinite(percent)) {
    throw new Error('percent must be in [0, 100].');
  }
  if (n === 1) return 0;
  const r = Math.floor((percent / 100) * n);
  return Math.min(Math.max(r, 0), n - 1);
}

export function formatPercent(p: number, digits = 2): string {
  if (!Number.isFinite(p)) return '—';
  return `${(p * 100).toFixed(digits)}%`;
}

export function formatPp(pp: number, digits = 2): string {
  if (!Number.isFinite(pp)) return '—';
  const sign = pp > 0 ? '+' : '';
  return `${sign}${pp.toFixed(digits)} pp`;
}

export function generateDatingTheoryResult(params: {
  n: number;
  strategy: StrategyMode;
  rejectPercent: number;
  rejectCountCustom: number;
}): DatingTheoryResult {
  const { n, strategy, rejectPercent, rejectCountCustom } = params;
  const optimalRejectCount = calculateOptimalRejectionCount(n);
  const optimalProbability = calculateSelectionProbability(
    optimalRejectCount,
    n
  );

  let rejectCount: number;
  switch (strategy) {
    case 'optimal':
      rejectCount = optimalRejectCount;
      break;
    case 'customPercent':
      rejectCount = rejectCountFromPercent(n, rejectPercent);
      break;
    case 'customCount':
      rejectCount = Math.min(Math.max(rejectCountCustom, 0), n - 1);
      break;
    default: {
      const _e: never = strategy;
      throw new Error(`Unknown strategy: ${_e}`);
    }
  }

  const probability = calculateSelectionProbability(rejectCount, n);
  const probabilityDifferencePp =
    (optimalProbability - probability) * 100;
  let vsOptimalLabel: string;
  if (Math.abs(probabilityDifferencePp) < 0.005) {
    vsOptimalLabel = 'Matches the calculated optimal strategy for this n.';
  } else if (probabilityDifferencePp > 0) {
    vsOptimalLabel = `Lower than optimal by ${Math.abs(probabilityDifferencePp).toFixed(2)} percentage points.`;
  } else {
    vsOptimalLabel = `Higher than the floor(n/e) rule by ${Math.abs(probabilityDifferencePp).toFixed(2)} percentage points (another integer r may be slightly better for small n).`;
  }

  const asymptoticPercent = ASYMPTOTIC_PERCENT;
  const vsAsymptoticPp = probability * 100 - asymptoticPercent;

  return {
    n,
    rejectCount,
    selectionStart: calculateSelectionThreshold(rejectCount),
    rejectPercent: (rejectCount / n) * 100,
    probability,
    probabilityPercent: probability * 100,
    optimalRejectCount,
    optimalProbability,
    optimalProbabilityPercent: optimalProbability * 100,
    asymptoticPercent,
    probabilityDifferencePp,
    vsOptimalLabel,
    vsAsymptoticPp,
    strategyLabel:
      STRATEGY_OPTIONS.find((s) => s.value === strategy)?.label ?? strategy,
    selectionRule:
      rejectCount === 0
        ? n === 1
          ? 'Select the only candidate.'
          : 'With r = 0, select the first candidate (probability 1/n).'
        : `Reject the first ${rejectCount} candidate${rejectCount === 1 ? '' : 's'} for exploration, then select the first later candidate better than all previously observed.`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DatingTheoryResult,
  pageUrl: string
): string {
  return [
    'Dating Theory Calculator',
    `Candidates (n): ${result.n}`,
    `Strategy: ${result.strategyLabel}`,
    `Reject first: ${result.rejectCount} (${result.rejectPercent.toFixed(1)}%)`,
    `Selection starts at candidate #${result.selectionStart}`,
    `P(best): ${formatPercent(result.probability)}`,
    `Optimal P: ${formatPercent(result.optimalProbability)} (r=${result.optimalRejectCount})`,
    `Asymptotic 1/e ≈ ${result.asymptoticPercent.toFixed(2)}%`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
