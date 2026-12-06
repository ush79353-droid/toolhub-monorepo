/**
 * Brief Interview for Mental Status (BIMS) — MDS 3.0 Section C0500.
 *
 * Scoring: repetition (0–3) + temporal orientation year (0–3), month (0–2),
 * day of week (0–1) + delayed recall sock/blue/bed (0–2 each) = 0–15.
 *
 * Interpretation bands (educational; MDS uses item-level coding):
 * - 0–7: severe cognitive impact
 * - 8–12: moderate impairment
 * - 13–15: intact cognitive response
 *
 * An incomplete interview is coded 99 in MDS; a completed interview with
 * all zeros is valid score 0 — not the same as inability/refusal to complete.
 *
 * Source: CMS MDS 3.0 RAI Manual (Brief Interview for Mental Status, C0200–C0500)
 * https://www.cms.gov/medicare/quality/nursing-home-improvement/resident-assessment-instrument-manual
 *
 * Screening aid only — does not diagnose dementia or cognitive disorder.
 */

import type { BimsBand, BimsInput, BimsResult } from './types';

export type BimsOption<T extends number> = { value: T; label: string };

function opt<T extends number>(value: T, label: string): BimsOption<T> {
  return { value, label };
}

export const WORDS_REPEATED_OPTIONS = [
  opt(0, 'No word repeated'),
  opt(1, 'One word repeated'),
  opt(2, 'Two words repeated'),
  opt(3, 'All words repeated'),
] as const;

export const YEAR_ORIENTATION_OPTIONS = [
  opt(0, 'Missed by >5 years or no answer'),
  opt(1, 'Missed by 2 – 5 years'),
  opt(2, 'Missed by 1 year'),
  opt(3, 'Correct'),
] as const;

export const MONTH_ORIENTATION_OPTIONS = [
  opt(0, 'Missed by >1 month or no answer'),
  opt(1, 'Missed by 6 days to one month'),
  opt(2, 'Accurate within 5 days'),
] as const;

export const DAY_OF_WEEK_OPTIONS = [
  opt(0, 'Incorrect or no answer'),
  opt(1, 'Correct'),
] as const;

export const RECALL_SOCK_OPTIONS = [
  opt(0, 'No, could not recall'),
  opt(1, 'Yes, after cueing "something to wear"'),
  opt(2, 'Yes, no cue required'),
] as const;

export const RECALL_BLUE_OPTIONS = [
  opt(0, 'No, could not recall'),
  opt(1, 'Yes, after cueing "color"'),
  opt(2, 'Yes, no cue required'),
] as const;

export const RECALL_BED_OPTIONS = [
  opt(0, 'No, could not recall'),
  opt(1, 'Yes, after cueing "a piece of furniture"'),
  opt(2, 'Yes, no cue required'),
] as const;

export function sumBimsPoints(input: BimsInput): number {
  return (
    (input.wordsRepeated ?? 0) +
    (input.yearOrientation ?? 0) +
    (input.monthOrientation ?? 0) +
    (input.dayOfWeekOrientation ?? 0) +
    (input.recallSock ?? 0) +
    (input.recallBlue ?? 0) +
    (input.recallBed ?? 0)
  );
}

export function formatBimsTotal(total: number): string {
  if (!Number.isFinite(total) || total < 0 || total > 15) return '';
  return total.toString().padStart(2, '0');
}

export function classifyBims(total: number): BimsBand | null {
  if (!Number.isFinite(total) || total < 0 || total > 15) return null;
  if (total <= 7) return 'severe';
  if (total <= 12) return 'moderate';
  return 'intact';
}

const BAND_LABEL: Record<BimsBand, string> = {
  severe: 'Severe cognitive impact',
  moderate: 'Moderate impairment',
  intact: 'Intact cognitive response',
};

export function bandLabel(band: BimsBand): string {
  return BAND_LABEL[band];
}

export function interpretationSentence(total: number, band: BimsBand): string {
  const pointsWord = total === 1 ? 'point' : 'points';
  return `According to the score of ${total} ${pointsWord}, the patient has ${bandLabel(band).toLowerCase()}.`;
}

/** All maximum item scores → 15 (reference UX fixture; not a default form state). */
export function maximumIntactInput(): BimsInput {
  return {
    wordsRepeated: 3,
    yearOrientation: 3,
    monthOrientation: 2,
    dayOfWeekOrientation: 1,
    recallSock: 2,
    recallBlue: 2,
    recallBed: 2,
  };
}

/** All minimum item scores on a completed interview → 0. */
export function minimumCompletedInput(): BimsInput {
  return {
    wordsRepeated: 0,
    yearOrientation: 0,
    monthOrientation: 0,
    dayOfWeekOrientation: 0,
    recallSock: 0,
    recallBlue: 0,
    recallBed: 0,
  };
}

export function calculateBims(input: BimsInput): BimsResult | null {
  const total = sumBimsPoints(input);
  const band = classifyBims(total);
  if (!band) return null;
  return {
    total,
    totalDisplay: formatBimsTotal(total),
    band,
    bandLabel: bandLabel(band),
    interpretationSentence: interpretationSentence(total, band),
    disclaimer:
      'The BIMS is a standardized screening interview used in MDS 3.0. It cannot diagnose dementia or replace clinical judgment. MDS codes an incomplete interview as 99; that is not the same as a completed score of 0.',
  };
}