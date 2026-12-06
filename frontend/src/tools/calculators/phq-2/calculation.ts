/**
 * Patient Health Questionnaire-2 (PHQ-2) — first two items of PHQ-9.
 *
 * Over the last 2 weeks, each item is scored 0–3:
 *   0 Not at all
 *   1 Several days
 *   2 More than half the days
 *   3 Nearly every day
 *
 * Total score = sum of both items (range 0–6).
 *
 * Commonly cited positive screen threshold: total ≥ 3 suggests further
 * depression evaluation (not a diagnosis).
 * Source: Kroenke K, Spitzer RL, Williams JB. The Patient Health
 * Questionnaire-2: validity of a two-item depression screener. Med Care.
 * 2003;41(11):1284-1292.
 *
 * Reference PPV and likelihood ratios below (scores 1–6) are teaching values
 * from Kroenke et al. (2003) Table 3 for major depressive disorder (MDD) and
 * any depressive disorder in their studied primary-care population (~18%
 * MDD prevalence). PPV depends on disease prevalence; do not treat as
 * individual diagnostic probability.
 *
 * Screening aid only — not a diagnosis. A low score does not rule out
 * depression.
 */

import type {
  Phq2Input,
  Phq2ItemScore,
  Phq2ReferenceStats,
  Phq2Result,
} from './types';

export type Phq2Option = { value: Phq2ItemScore; label: string };

function opt(value: Phq2ItemScore, label: string): Phq2Option {
  return { value, label };
}

export const PHQ2_FREQUENCY_OPTIONS = [
  opt(0, 'Not at all'),
  opt(1, 'Several days'),
  opt(2, 'More than half the days'),
  opt(3, 'Nearly every day'),
] as const;

/** ≥3 total is the commonly cited PHQ-2 positive screen cut-off (Kroenke 2003). */
export const PHQ2_POSITIVE_SCREEN_THRESHOLD = 3;

export const DISCLAIMER =
  'Educational PHQ-2 screening worksheet only. It does not diagnose depression or replace evaluation by a qualified clinician. Answers stay on your device and are not stored by this tool. If you are struggling or in crisis, contact a mental health professional or local emergency services.';

export const REFERENCE_POPULATION_NOTE =
  'Reference PPV and likelihood ratios (scores 1–6) are from Kroenke et al., Med Care 2003, in a primary-care sample with ~18% major depressive disorder prevalence. PPV changes with prevalence.';

/** Kroenke et al. 2003 — scores 1–6 (index 0 unused). */
const REFERENCE_BY_SCORE: ReadonlyArray<Phq2ReferenceStats | null> = [
  null,
  {
    mddPositivePredictiveValuePercent: 15.4,
    mddLikelihoodRatio: 0.3,
    anyDisorderPositivePredictiveValuePercent: 36.9,
    anyDisorderLikelihoodRatio: 0.6,
  },
  {
    mddPositivePredictiveValuePercent: 21.1,
    mddLikelihoodRatio: 0.6,
    anyDisorderPositivePredictiveValuePercent: 48.3,
    anyDisorderLikelihoodRatio: 1.3,
  },
  {
    mddPositivePredictiveValuePercent: 38.4,
    mddLikelihoodRatio: 2.9,
    anyDisorderPositivePredictiveValuePercent: 75,
    anyDisorderLikelihoodRatio: 5.4,
  },
  {
    mddPositivePredictiveValuePercent: 45.4,
    mddLikelihoodRatio: 5.5,
    anyDisorderPositivePredictiveValuePercent: 81.2,
    anyDisorderLikelihoodRatio: 15.7,
  },
  {
    mddPositivePredictiveValuePercent: 56.4,
    mddLikelihoodRatio: 10.3,
    anyDisorderPositivePredictiveValuePercent: 84.6,
    anyDisorderLikelihoodRatio: 17.9,
  },
  {
    mddPositivePredictiveValuePercent: 78.6,
    mddLikelihoodRatio: 48.2,
    anyDisorderPositivePredictiveValuePercent: 92.9,
    anyDisorderLikelihoodRatio: 58.1,
  },
];

export function sumPhq2Score(input: Phq2Input): number {
  return (input.littleInterest ?? 0) + (input.feelingDown ?? 0);
}

export function referenceStatsForTotal(
  total: number,
): Phq2ReferenceStats | null {
  if (!Number.isInteger(total) || total < 1 || total > 6) return null;
  return REFERENCE_BY_SCORE[total] ?? null;
}

export function isPhq2ScreenPositive(total: number): boolean {
  return total >= PHQ2_POSITIVE_SCREEN_THRESHOLD;
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const digits = value % 1 === 0 ? 0 : 1;
  return `${value.toFixed(digits)}%`;
}

export function formatLikelihoodRatio(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const digits = value >= 10 ? 1 : value % 1 === 0 ? 0 : 1;
  return value.toFixed(digits);
}

export function screenLabel(total: number): string {
  if (total >= PHQ2_POSITIVE_SCREEN_THRESHOLD) {
    return 'Positive screen (≥3)';
  }
  return 'Negative screen (<3)';
}

export function screenNote(total: number): string {
  if (total >= PHQ2_POSITIVE_SCREEN_THRESHOLD) {
    return 'A total of 3 or higher on the PHQ-2 is commonly used to prompt further depression evaluation. This is not a depression diagnosis.';
  }
  return 'A total below 3 is commonly classified as a negative PHQ-2 screen, but depression cannot be ruled out from this result alone.';
}

export function calculatePhq2(input: Phq2Input): Phq2Result | null {
  if (input.littleInterest === null || input.feelingDown === null) {
    return null;
  }

  const total = sumPhq2Score(input);
  if (!Number.isFinite(total) || total < 0 || total > 6) return null;

  const positive = isPhq2ScreenPositive(total);

  return {
    total,
    formattedTotal: String(total),
    screenPositive: positive,
    screenLabel: screenLabel(total),
    screenNote: screenNote(total),
    referenceStats: referenceStatsForTotal(total),
    referencePopulationNote: REFERENCE_POPULATION_NOTE,
    disclaimer: DISCLAIMER,
  };
}