/**
 * Omega estimated Sock Loss model (heuristic, not empirical laundry science).
 * Factors are configurable assumptions for a lighthearted estimator.
 */

import type {
  LaundryAttitude,
  PrecautionLevel,
} from './types';

export const MODEL_VERSION = 'omega-sock-loss-v1-2026-11';

export const MODEL_DISCLAIMER =
  'Omega estimated Sock Loss Index — a lighthearted heuristic, not a scientifically validated prediction of laundry outcomes.';

/** Baseline probability a single sock is lost during one wash cycle. */
export const BASELINE_SOCK_LOSS_PROBABILITY = 0.012;

/** Precautions reduce risk (multiplicative factor on baseline). */
export const PRECAUTION_FACTORS: Record<PrecautionLevel, number> = {
  none: 1.35,
  basic: 1.1,
  moderate: 0.9,
  careful: 0.7,
  maximum: 0.5,
};

/**
 * More wash-type categories → more handling/sorting transitions.
 * Factor = 1 + 0.08 * max(0, washTypes - 1), capped.
 */
export function washComplexityFactor(washTypes: number): number {
  const extra = Math.max(0, washTypes - 1);
  return Math.min(1.8, 1 + 0.08 * extra);
}

/** Subjective attitude heuristic — not a validated predictor. */
export const ATTITUDE_FACTORS: Record<LaundryAttitude, number> = {
  love: 0.85,
  like: 0.92,
  neutral: 1,
  dislike: 1.12,
  hate: 1.25,
};

/**
 * Load-size factor from socks washed per week relative to a reference of 28.
 * Larger loads → slightly higher modeled risk (more items in drum).
 */
export function laundryLoadFactor(socksPerWeek: number): number {
  if (socksPerWeek <= 0) return 1;
  const ratio = socksPerWeek / 28;
  return Math.min(1.6, Math.max(0.75, Math.sqrt(ratio)));
}

export const RISK_THRESHOLDS = {
  lowMax: 1.2,
  moderateMax: 2.5,
  highMax: 4.5,
} as const;
