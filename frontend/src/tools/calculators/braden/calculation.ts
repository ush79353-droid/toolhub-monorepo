/**
 * Braden Scale for Predicting Pressure Sore Risk (Braden & Bergstrom, 1987).
 *
 * Six subscales summed to 6–23. Higher totals indicate lower pressure-injury
 * risk. Friction/shear is scored 1–3; other subscales are 1–4.
 *
 * Educational risk bands (reference article / common teaching cutoffs; facilities
 * may use different thresholds):
 * - ≥18: Average (lower risk on this scale)
 * - 16–17: Mild
 * - 13–15: Moderate
 * - ≤12: High
 *
 * Source: StatPearls — Pressure Injury Risk Assessment and Prevention: The
 * Braden Scale (NCBI Bookshelf NBK333156)
 * https://www.ncbi.nlm.nih.gov/books/NBK333156/
 *
 * Screening aid only — does not diagnose pressure injury or replace nursing
 * assessment.
 */

import type {
  BradenBand,
  BradenField,
  BradenFourPoint,
  BradenFrictionScore,
  BradenInput,
  BradenResult,
  BradenSubscaleScore,
} from './types';
import { BRADEN_FIELDS } from './types';

export type BradenOption<T extends number> = { value: T; label: string };

function opt<T extends number>(value: T, label: string): BradenOption<T> {
  return { value, label };
}

export const SENSORY_PERCEPTION_OPTIONS = [
  opt(1, 'Completely limited'),
  opt(2, 'Very limited'),
  opt(3, 'Slightly limited'),
  opt(4, 'No impairment'),
] as const;

export const MOISTURE_OPTIONS = [
  opt(1, 'Constantly moist'),
  opt(2, 'Very moist'),
  opt(3, 'Occasionally moist'),
  opt(4, 'Rarely moist'),
] as const;

export const ACTIVITY_OPTIONS = [
  opt(1, 'Bedfast'),
  opt(2, 'Chairfast'),
  opt(3, 'Walks occasionally'),
  opt(4, 'Walks frequently'),
] as const;

export const MOBILITY_OPTIONS = [
  opt(1, 'Completely immobile'),
  opt(2, 'Very limited'),
  opt(3, 'Slightly limited'),
  opt(4, 'No limitation'),
] as const;

export const NUTRITION_OPTIONS = [
  opt(1, 'Very poor'),
  opt(2, 'Probably inadequate'),
  opt(3, 'Adequate'),
  opt(4, 'Excellent'),
] as const;

export const FRICTION_SHEAR_OPTIONS = [
  opt(1, 'Problem'),
  opt(2, 'Potential problem'),
  opt(3, 'No apparent problem'),
] as const;

export const SUBSCALE_LABELS: Record<BradenField, string> = {
  sensoryPerception: 'Sensory perception',
  moisture: 'Moisture',
  activity: 'Activity',
  mobility: 'Mobility',
  nutrition: 'Nutrition',
  frictionShear: 'Friction and shear',
};

export const BRADEN_MIN_TOTAL = 6;
export const BRADEN_MAX_TOTAL = 23;

export function sumBradenPoints(input: BradenInput): number {
  return BRADEN_FIELDS.reduce((sum, key) => sum + (input[key] ?? 0), 0);
}

export function classifyBraden(total: number): BradenBand | null {
  if (!Number.isFinite(total) || total < BRADEN_MIN_TOTAL || total > BRADEN_MAX_TOTAL) {
    return null;
  }
  if (total >= 18) return 'average';
  if (total >= 16) return 'mild';
  if (total >= 13) return 'moderate';
  return 'high';
}

const BAND_LABEL: Record<BradenBand, string> = {
  average: 'Average',
  mild: 'Mild',
  moderate: 'Moderate',
  high: 'High',
};

export function bandLabel(band: BradenBand): string {
  return BAND_LABEL[band];
}

export function subscaleScoresFromInput(input: BradenInput): BradenSubscaleScore[] {
  return BRADEN_FIELDS.map((key) => ({
    key,
    label: SUBSCALE_LABELS[key],
    points: input[key] as number,
  }));
}

export function interpretationSentence(total: number, band: BradenBand): string {
  const pointsWord = total === 1 ? 'point' : 'points';
  return `According to the score of ${total} ${pointsWord}, this patient belongs to the ${bandLabel(band)} group.`;
}

/** Screenshot / reference UX fixture (all best options → 23); not a default form state. */
export function maximumLowRiskFixture(): BradenInput {
  return {
    sensoryPerception: 4,
    moisture: 4,
    activity: 4,
    mobility: 4,
    nutrition: 4,
    frictionShear: 3,
  };
}

/** All minimum subscale scores → 6. */
export function minimumHighRiskFixture(): BradenInput {
  return {
    sensoryPerception: 1,
    moisture: 1,
    activity: 1,
    mobility: 1,
    nutrition: 1,
    frictionShear: 1,
  };
}

export function calculateBraden(input: BradenInput): BradenResult | null {
  const total = sumBradenPoints(input);
  const band = classifyBraden(total);
  if (!band) return null;
  return {
    subscaleScores: subscaleScoresFromInput(input),
    total,
    band,
    bandLabel: bandLabel(band),
    interpretationSentence: interpretationSentence(total, band),
    disclaimer:
      'The Braden Scale supports nursing assessment of pressure-injury risk. Risk labels and cutoffs vary by institution — confirm with your clinical protocol. This tool does not diagnose pressure injury or prescribe prevention or treatment.',
  };
}

export type { BradenFourPoint, BradenFrictionScore };