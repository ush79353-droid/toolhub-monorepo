/**
 * AP® Bio Score Calculator — Omni-style five FRQ practice model + 0–120 weighted composite.
 */

export const MC_MAX = 60;
export const Q1_MAX = 10;
export const Q2_MAX = 10;
export const Q3_MAX = 4;
export const Q4_MAX = 4;
export const Q5_MAX = 4;
export const FRQ_MAX = Q1_MAX + Q2_MAX + Q3_MAX + Q4_MAX + Q5_MAX; // 32
export const COMPOSITE_MAX = 120;
export const COMPOSITE_HALF = COMPOSITE_MAX / 2; // 60 — each section 50%

export const SCORING_MODEL_ID = 'omni-five-frq-50-50-v1' as const;

export const MODEL_NOTE =
  'Practice model: MC 0–60 + five FRQ prompts (10+10+4+4+4=32). Composite uses equal 50%/50% weighting onto a 0–120 scale (MC×1 + FRQ×60/32). Official College Board exams currently use six FRQs (9+9+4+4+4+4) and unpublished year-specific cutoffs.';

export const DISCLAIMER =
  'Estimate only — not an official College Board AP® score. Conversion thresholds are illustrative and vary by exam year.';

export const GUIDANCE_NOTE =
  'Enter multiple-choice correct count and all five free-response rubric scores. Composite and estimated AP® score (1–5) appear when every field is set.';

/** Illustrative composite→AP thresholds on the 0–120 weighted scale (not official cutoffs). */
export const AP_THRESHOLDS = [
  { ap: 5 as const, minComposite: 92, label: 'Extremely well qualified' },
  { ap: 4 as const, minComposite: 72, label: 'Well qualified' },
  { ap: 3 as const, minComposite: 52, label: 'Qualified' },
  { ap: 2 as const, minComposite: 31, label: 'Possibly qualified' },
  { ap: 1 as const, minComposite: 0, label: 'No recommendation' },
] as const;

/** May 2024 College Board global score distribution (dated). */
export const SCORE_DISTRIBUTION_2024 = [
  { ap: 5, percent: 16.8 },
  { ap: 4, percent: 23.1 },
  { ap: 3, percent: 28.4 },
  { ap: 2, percent: 21.7 },
  { ap: 1, percent: 10.0 },
] as const;

export const DISTRIBUTION_YEAR = 2024;
export const DISTRIBUTION_SOURCE =
  'College Board AP Biology Student Score Distributions — Global AP Exams — May 2024 (N=260,062; mean 3.15).';

export interface ApBioScoreInput {
  multipleChoice: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
}

export interface ApBioScoreResult {
  multipleChoice: number;
  q1: number;
  q2: number;
  q3: number;
  q4: number;
  q5: number;
  frqTotal: number;
  mcWeighted: number;
  frqWeighted: number;
  composite: number;
  apScore: 1 | 2 | 3 | 4 | 5;
  qualification: string;
  interpretation: string;
  summaryText: string;
  explanation: string;
}

export interface ApBioScoreFieldErrors {
  form?: string;
  multipleChoice?: string;
  q1?: string;
  q2?: string;
  q3?: string;
  q4?: string;
  q5?: string;
}

export function createDefaultInput(): ApBioScoreInput {
  return {
    multipleChoice: '',
    q1: '',
    q2: '',
    q3: '',
    q4: '',
    q5: '',
  };
}

export function createEmptyInput(): ApBioScoreInput {
  return createDefaultInput();
}

export function createBlankInput(): ApBioScoreInput {
  return createDefaultInput();
}
