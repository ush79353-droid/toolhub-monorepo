/**
 * Generalized Anxiety Disorder 7-item scale (GAD-7).
 *
 * Over the last 2 weeks, each item is scored 0–3:
 *   0 Not at all
 *   1 Several days
 *   2 More than half the days
 *   3 Nearly every day
 *
 * Total score = sum of all seven items (range 0–21).
 *
 * Commonly cited severity bands (Spitzer et al., 2006):
 *   0–4  minimal anxiety
 *   5–9  mild anxiety
 *  10–14 moderate anxiety
 *  15–21 severe anxiety
 *
 * A total of 10 or more is widely used as a positive screen suggesting further
 * evaluation for generalized anxiety disorder (not a diagnosis).
 *
 * Source: Spitzer RL, Kroenke K, Williams JB, Löwe B. A brief measure for
 * assessing generalized anxiety disorder: the GAD-7. Arch Intern Med.
 * 2006;166(10):1092-1097.
 *
 * Screening aid only — not a diagnosis. A low score does not rule out anxiety.
 */

import type {
  Gad7Field,
  Gad7Input,
  Gad7ItemScore,
  Gad7Result,
  Gad7SeverityBand,
} from './types';

export type Gad7Option = { value: Gad7ItemScore; label: string };

function opt(value: Gad7ItemScore, label: string): Gad7Option {
  return { value, label };
}

export const GAD7_FREQUENCY_OPTIONS = [
  opt(0, 'Not at all'),
  opt(1, 'Several days'),
  opt(2, 'More than half the days'),
  opt(3, 'Nearly every day'),
] as const;

/** ≥10 is the commonly cited GAD-7 positive screen cut-off (Spitzer et al. 2006). */
export const GAD7_POSITIVE_SCREEN_THRESHOLD = 10;

export const GAD7_ITEM_COUNT = 7;

export const GAD7_MAX_TOTAL = 21;

export const DISCLAIMER =
  'Educational GAD-7 screening worksheet only. It does not diagnose generalized anxiety disorder or replace evaluation by a qualified clinician. Answers stay on your device and are not stored by this tool. If you are struggling or in crisis, contact a mental health professional or local emergency services.';

export interface Gad7QuestionDef {
  field: Gad7Field;
  number: number;
  text: string;
}

export const GAD7_QUESTIONS: readonly Gad7QuestionDef[] = [
  {
    field: 'nervousAnxious',
    number: 1,
    text: 'Feeling nervous, anxious, or on edge',
  },
  {
    field: 'cannotStopWorrying',
    number: 2,
    text: 'Not being able to stop or control worrying',
  },
  {
    field: 'worryTooMuch',
    number: 3,
    text: 'Worrying too much about different things',
  },
  {
    field: 'troubleRelaxing',
    number: 4,
    text: 'Trouble relaxing',
  },
  {
    field: 'restless',
    number: 5,
    text: 'Being so restless that it is hard to sit still',
  },
  {
    field: 'irritable',
    number: 6,
    text: 'Becoming easily annoyed or irritable',
  },
  {
    field: 'fearAwful',
    number: 7,
    text: 'Feeling afraid, as if something awful might happen',
  },
];

export const GAD7_SEVERITY_BANDS: ReadonlyArray<{
  band: Gad7SeverityBand;
  min: number;
  max: number;
  label: string;
}> = [
  { band: 'minimal', min: 0, max: 4, label: 'Minimal anxiety (0–4)' },
  { band: 'mild', min: 5, max: 9, label: 'Mild anxiety (5–9)' },
  { band: 'moderate', min: 10, max: 14, label: 'Moderate anxiety (10–14)' },
  { band: 'severe', min: 15, max: 21, label: 'Severe anxiety (15–21)' },
];

export function sumGad7Score(input: Gad7Input): number {
  return GAD7_QUESTIONS.reduce(
    (sum, q) => sum + (input[q.field] ?? 0),
    0,
  );
}

export function severityBandForTotal(total: number): Gad7SeverityBand {
  if (total <= 4) return 'minimal';
  if (total <= 9) return 'mild';
  if (total <= 14) return 'moderate';
  return 'severe';
}

export function severityLabel(band: Gad7SeverityBand): string {
  const row = GAD7_SEVERITY_BANDS.find((b) => b.band === band);
  return row?.label ?? band;
}

export function severityNote(total: number, band: Gad7SeverityBand): string {
  const base =
    'Severity bands (0–4 minimal, 5–9 mild, 10–14 moderate, 15–21 severe) are commonly cited teaching cut-offs from Spitzer et al. (Arch Intern Med 2006). They describe symptom burden on the scale, not a diagnosis.';
  if (band === 'minimal' || band === 'mild') {
    return `${base} A lower total does not rule out clinically significant anxiety.`;
  }
  if (total >= GAD7_POSITIVE_SCREEN_THRESHOLD) {
    return `${base} A total of 10 or higher is also widely used as a positive GAD-7 screen suggesting further clinical evaluation.`;
  }
  return base;
}

export function isGad7ScreenPositive(total: number): boolean {
  return total >= GAD7_POSITIVE_SCREEN_THRESHOLD;
}

export function screenLabel(total: number): string {
  if (total >= GAD7_POSITIVE_SCREEN_THRESHOLD) {
    return 'Positive screen (≥10)';
  }
  return 'Below common screen threshold (<10)';
}

export function screenNote(total: number): string {
  if (total >= GAD7_POSITIVE_SCREEN_THRESHOLD) {
    return 'A GAD-7 total of 10 or higher is commonly used to prompt further evaluation for generalized anxiety disorder. This is not an anxiety diagnosis.';
  }
  return 'A total below 10 is commonly below the cited GAD-7 positive screen threshold, but anxiety or other conditions may still warrant clinical attention.';
}

export function calculateGad7(input: Gad7Input): Gad7Result | null {
  const allAnswered = GAD7_QUESTIONS.every((q) => input[q.field] !== null);
  if (!allAnswered) return null;

  const total = sumGad7Score(input);
  if (!Number.isFinite(total) || total < 0 || total > GAD7_MAX_TOTAL) {
    return null;
  }

  const band = severityBandForTotal(total);
  const positive = isGad7ScreenPositive(total);

  return {
    total,
    formattedTotal: String(total),
    severityBand: band,
    severityLabel: severityLabel(band),
    severityNote: severityNote(total, band),
    screenPositive: positive,
    screenLabel: screenLabel(total),
    screenNote: screenNote(total),
    disclaimer: DISCLAIMER,
  };
}