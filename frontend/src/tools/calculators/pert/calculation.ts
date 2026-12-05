import {
  DISCLAIMER,
  MODEL_NOTE,
  unitShort,
  type PertResult,
  type PertTimeUnit,
} from './types';

/** Convert a duration to hours for internal math. */
export function toHours(value: number, unit: PertTimeUnit): number {
  switch (unit) {
    case 'minutes':
      return value / 60;
    case 'hours':
      return value;
    case 'days':
      return value * 24;
    case 'weeks':
      return value * 24 * 7;
  }
}

export function fromHours(hours: number, unit: PertTimeUnit): number {
  switch (unit) {
    case 'minutes':
      return hours * 60;
    case 'hours':
      return hours;
    case 'days':
      return hours / 24;
    case 'weeks':
      return hours / (24 * 7);
  }
}

/** TE = (O + 4M + P) / 6 */
export function calculatePertEstimate(
  optimistic: number,
  mostProbable: number,
  pessimistic: number
): number {
  return (optimistic + 4 * mostProbable + pessimistic) / 6;
}

/** SD = (P − O) / 6 */
export function calculatePertStandardDeviation(
  optimistic: number,
  pessimistic: number
): number {
  return (pessimistic - optimistic) / 6;
}

/** Z = (D − TE) / SD */
export function calculateZScore(
  desired: number,
  te: number,
  sd: number
): number {
  if (!(sd > 0)) throw new Error('Standard deviation must be positive');
  return (desired - te) / sd;
}

/**
 * Abramowitz & Stegun 7.1.26 erf → Φ (same approach as Black–Scholes helper).
 * Max |error| ~ 7.5e-8.
 */
function erf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const a = Math.abs(z);
  const p = 0.3275911;
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const t = 1 / (1 + p * a);
  const y =
    1 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-a * a);
  return sign * y;
}

/** Standard normal CDF Φ(x). */
export function standardNormalCDF(x: number): number {
  if (!Number.isFinite(x)) return Number.NaN;
  if (x === 0) return 0.5;
  return 0.5 * (1 + erf(x / Math.SQRT2));
}

export function calculateCompletionProbability(z: number): number {
  const p = standardNormalCDF(z);
  if (!Number.isFinite(p)) throw new Error('Invalid probability');
  return p;
}

function formatDuration(value: number, unit: PertTimeUnit): string {
  const display =
    Math.abs(value - Math.round(value)) < 1e-9
      ? String(Math.round(value))
      : (Math.round(value * 100) / 100).toFixed(2);
  return `${display} ${unitShort(unit)}`;
}

export function generatePertResult(params: {
  optimisticHours: number;
  mostProbableHours: number;
  pessimisticHours: number;
  desiredHours: number | null;
  displayUnit: PertTimeUnit;
}): PertResult {
  const {
    optimisticHours,
    mostProbableHours,
    pessimisticHours,
    desiredHours,
    displayUnit,
  } = params;

  const teHours = calculatePertEstimate(
    optimisticHours,
    mostProbableHours,
    pessimisticHours
  );
  const sdHours = calculatePertStandardDeviation(
    optimisticHours,
    pessimisticHours
  );
  const zeroVariance = !(sdHours > 0);

  let zScore: number | null = null;
  let probability: number | null = null;
  let zScoreLabel = '—';
  let probabilityLabel = '—';

  if (desiredHours != null) {
    if (zeroVariance) {
      zScoreLabel = 'N/A (zero variance)';
      probabilityLabel =
        'Normal approximation not applicable when O = P (SD = 0).';
    } else {
      zScore = calculateZScore(desiredHours, teHours, sdHours);
      probability = calculateCompletionProbability(zScore);
      zScoreLabel = (Math.round(zScore * 100) / 100).toFixed(2);
      probabilityLabel = `${(probability * 100).toFixed(2)}%`;
    }
  }

  const teDisplay = fromHours(teHours, displayUnit);
  const sdDisplay = fromHours(sdHours, displayUnit);

  return {
    optimisticHours,
    mostProbableHours,
    pessimisticHours,
    desiredHours,
    teHours,
    sdHours,
    displayUnit,
    teDisplay,
    sdDisplay,
    teLabel: formatDuration(teDisplay, displayUnit),
    sdLabel: formatDuration(sdDisplay, displayUnit),
    zScore,
    zScoreLabel,
    probability,
    probabilityLabel,
    zeroVariance,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PertResult,
  pageUrl: string
): string {
  return [
    'PERT Calculator',
    `PERT estimate (TE): ${result.teLabel}`,
    `Standard deviation: ${result.sdLabel}`,
    `Z-score: ${result.zScoreLabel}`,
    `Probability of completion: ${result.probabilityLabel}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
