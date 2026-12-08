/**
 * AP® Chem Score Calculator — CED-aligned MC + 3 long / 4 short FRQ, 0–100 weighted composite.
 */

export const MC_MAX = 60;
export const LQ_MAX = 10;
export const SQ_MAX = 4;
export const LONG_COUNT = 3;
export const SHORT_COUNT = 4;
export const FRQ_MAX = LONG_COUNT * LQ_MAX + SHORT_COUNT * SQ_MAX; // 46
export const COMPOSITE_MAX = 100;
export const COMPOSITE_HALF = COMPOSITE_MAX / 2; // 50 — each section 50%

export const SCORING_MODEL_ID = 'ced-chem-50-50-v1' as const;

export const MODEL_NOTE =
  'CED-aligned practice model: MC 0–60 (50%) + three long FRQs (10 each) and four short FRQs (4 each) = 46 (50%). Composite = MC×50/60 + FRQ×50/46 on a 0–100 scale. Official College Board cutoffs are unpublished and vary by year.';

export const DISCLAIMER =
  'Estimate only — not an official College Board AP® score. Conversion thresholds are illustrative and vary by exam year.';

export const GUIDANCE_NOTE =
  'Enter multiple-choice correct count and all seven free-response rubric scores. Composite (0–100) and estimated AP® score (1–5) appear when every field is set.';

/** Illustrative composite→AP thresholds on the 0–100 weighted scale (not official cutoffs). */
export const AP_THRESHOLDS = [
  { ap: 5 as const, minComposite: 72, label: 'Extremely well qualified' },
  { ap: 4 as const, minComposite: 58, label: 'Very well qualified' },
  { ap: 3 as const, minComposite: 42, label: 'Qualified' },
  { ap: 2 as const, minComposite: 27, label: 'Possibly qualified' },
  { ap: 1 as const, minComposite: 0, label: 'No recommendation' },
] as const;

/** May 2025 College Board global score distribution (dated). */
export const SCORE_DISTRIBUTION_2025 = [
  { ap: 5, percent: 17.8 },
  { ap: 4, percent: 28.6 },
  { ap: 3, percent: 31.5 },
  { ap: 2, percent: 15.9 },
  { ap: 1, percent: 6.2 },
] as const;

export const DISTRIBUTION_YEAR = 2025;
export const DISTRIBUTION_SOURCE =
  'College Board AP Chemistry Student Score Distributions — Global AP Exams — May 2025 (N=170,283; mean 3.36).';

export interface ApChemScoreInput {
  multipleChoice: string;
  lq1: string;
  lq2: string;
  lq3: string;
  sq1: string;
  sq2: string;
  sq3: string;
  sq4: string;
}

export interface ApChemScoreResult {
  multipleChoice: number;
  lq1: number;
  lq2: number;
  lq3: number;
  sq1: number;
  sq2: number;
  sq3: number;
  sq4: number;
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

export interface ApChemScoreFieldErrors {
  form?: string;
  multipleChoice?: string;
  lq1?: string;
  lq2?: string;
  lq3?: string;
  sq1?: string;
  sq2?: string;
  sq3?: string;
  sq4?: string;
}

export function createDefaultInput(): ApChemScoreInput {
  return {
    multipleChoice: '',
    lq1: '',
    lq2: '',
    lq3: '',
    sq1: '',
    sq2: '',
    sq3: '',
    sq4: '',
  };
}

export function createEmptyInput(): ApChemScoreInput {
  return createDefaultInput();
}

export function createBlankInput(): ApChemScoreInput {
  return createDefaultInput();
}
