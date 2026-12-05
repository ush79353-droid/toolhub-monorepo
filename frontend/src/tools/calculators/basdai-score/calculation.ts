/**
 * BASDAI — Bath Ankylosing Spondylitis Disease Activity Index.
 *
 * BASDAI = (Q1 + Q2 + Q3 + Q4 + (Q5 + Q6) / 2) / 5
 * Each Qi on a 0–10 numeric rating scale (past week).
 * Q6 is morning-stiffness duration on the same 0–10 scale
 * (10 ≈ ≥2 hours of stiffness in the original instrument mapping).
 *
 * Source: Garrett S et al. A new approach to defining disease status in
 * ankylosing spondylitis: the Bath Ankylosing Spondylitis Disease Activity
 * Index. J Rheumatol. 1994;21(12):2286-2291.
 *
 * Educational screening score only — does not diagnose active disease alone.
 */

import type {
  BasdaiInput,
  BasdaiQuestion,
  BasdaiResult,
  BasdaiSelect,
} from './types';

export const QUESTIONS: readonly BasdaiQuestion[] = [
  'q1',
  'q2',
  'q3',
  'q4',
  'q5',
  'q6',
] as const;

export const QUESTION_LABELS: Record<BasdaiQuestion, string> = {
  q1: 'Fatigue / tiredness',
  q2: 'AS neck, back or hip pain',
  q3: 'Pain / swelling in joints other than neck, back or hips',
  q4: 'Discomfort from areas tender to touch or pressure',
  q5: 'Morning stiffness (severity)',
  q6: 'Morning stiffness duration (0 = none, 10 ≈ ≥2 hours)',
};

export const SCORE_OPTIONS: { value: BasdaiSelect; label: string }[] = [
  { value: '', label: 'Select' },
  ...Array.from({ length: 11 }, (_, i) => ({
    value: String(i) as BasdaiSelect,
    label:
      i === 0
        ? '0 — None'
        : i === 10
          ? '10 — Very severe'
          : String(i),
  })),
];

export function parseScore(value: BasdaiSelect): number | null {
  if (value === '') return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0 || n > 10) return null;
  return n;
}

export function calculateBasdai(scores: {
  q1: number;
  q2: number;
  q3: number;
  q4: number;
  q5: number;
  q6: number;
}): BasdaiResult {
  const meanStiffness = (scores.q5 + scores.q6) / 2;
  const score =
    (scores.q1 + scores.q2 + scores.q3 + scores.q4 + meanStiffness) / 5;
  const rounded = Math.round(score * 100) / 100;
  const active = rounded >= 4;

  return {
    score: rounded,
    band: active ? 'active' : 'controlled',
    bandLabel: active
      ? '≥4 — commonly discussed as higher disease activity (educational)'
      : '<4 — commonly discussed as lower disease activity (educational)',
    formattedScore: Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(2).replace(/0$/, ''),
    disclaimer:
      'BASDAI (Garrett et al., 1994) is an educational patient-reported index for ankylosing spondylitis / axial SpA disease activity. It does not diagnose disease or authorize treatment changes by itself.',
  };
}

export function calculateBasdaiFromInput(
  input: BasdaiInput
): BasdaiResult | null {
  const values: number[] = [];
  for (const key of QUESTIONS) {
    const n = parseScore(input[key]);
    if (n === null) return null;
    values.push(n);
  }
  return calculateBasdai({
    q1: values[0],
    q2: values[1],
    q3: values[2],
    q4: values[3],
    q5: values[4],
    q6: values[5],
  });
}
