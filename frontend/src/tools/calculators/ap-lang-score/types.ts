/**
 * AP® Lang Score Calculator — CED MC 45% + three 6-point essays 55%, composite 0–100.
 */

export const MC_MAX = 45;
export const ESSAY_MAX = 6;
export const ESSAY_COUNT = 3;
export const FRQ_MAX = ESSAY_COUNT * ESSAY_MAX; // 18
export const COMPOSITE_MAX = 100;
export const MC_WEIGHT = 45;
export const FRQ_WEIGHT = 55;

export const SCORING_MODEL_ID = 'ced-lang-45-55-v1' as const;

export const MODEL_NOTE =
  'CED-aligned practice model: Reading MC 0–45 (45% of composite) + three essays on the 6-point rubric (Synthesis, Rhetorical Analysis, Argument; max 18 → 55%). Composite = (MC/45)×45 + (FRQ/18)×55. Official College Board cutoffs are unpublished and vary by year.';

export const DISCLAIMER =
  'Estimate only — not an official College Board AP® score. Conversion thresholds are illustrative (overlapping screenshot ranges resolved to mutually exclusive bands) and vary by exam year.';

export const GUIDANCE_NOTE =
  'Enter Reading correct count (0–45) and each essay’s 0–6 rubric score. Composite (0–100) and estimated AP® score (1–5) appear when every field is set.';

export const RUBRIC_TIP =
  'Each essay uses the 6-point AP Lang rubric: Thesis 0–1, Evidence & Commentary 0–4, Sophistication 0–1.';

/**
 * Mutually exclusive thresholds (higher score wins at boundaries).
 * Screenshot ranges overlapped; resolved to: 5≥75, 4≥65, 3≥53, 2≥35, else 1.
 */
export const AP_THRESHOLDS = [
  { ap: 5 as const, minComposite: 75, label: 'Extremely well qualified' },
  { ap: 4 as const, minComposite: 65, label: 'Very well qualified' },
  { ap: 3 as const, minComposite: 53, label: 'Qualified' },
  { ap: 2 as const, minComposite: 35, label: 'Possibly qualified' },
  { ap: 1 as const, minComposite: 0, label: 'No recommendation' },
] as const;

/** May 2025 College Board global score distribution (dated). */
export const SCORE_DISTRIBUTION_2025 = [
  { ap: 5, percent: 13.4 },
  { ap: 4, percent: 28.0 },
  { ap: 3, percent: 32.8 },
  { ap: 2, percent: 16.1 },
  { ap: 1, percent: 9.7 },
] as const;

export const DISTRIBUTION_YEAR = 2025;
export const DISTRIBUTION_SOURCE =
  'College Board AP English Language and Composition Student Score Distributions — Global AP Exams — May 2025 (N≈617,689; mean 3.19).';

export interface ApLangScoreInput {
  reading: string;
  synthesis: string;
  rhetorical: string;
  argument: string;
}

export interface ApLangScoreResult {
  reading: number;
  synthesis: number;
  rhetorical: number;
  argument: number;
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

export interface ApLangScoreFieldErrors {
  form?: string;
  reading?: string;
  synthesis?: string;
  rhetorical?: string;
  argument?: string;
}

export function createDefaultInput(): ApLangScoreInput {
  return {
    reading: '',
    synthesis: '',
    rhetorical: '',
    argument: '',
  };
}

export function createEmptyInput(): ApLangScoreInput {
  return createDefaultInput();
}

export function createBlankInput(): ApLangScoreInput {
  return createDefaultInput();
}
