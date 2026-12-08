/**
 * AP® World Calculator — MCQ 40% + SAQ 20% + DBQ 25% + LEQ 15%, composite 0–100.
 */

export const MCQ_MAX = 55;
export const SAQ_MAX = 3;
export const SAQ_COUNT = 3;
export const SAQ_TOTAL_MAX = SAQ_COUNT * SAQ_MAX; // 9
export const DBQ_MAX = 7;
export const LEQ_MAX = 6;
export const COMPOSITE_MAX = 100;

export const MCQ_WEIGHT = 40;
export const SAQ_WEIGHT = 20;
export const DBQ_WEIGHT = 25;
export const LEQ_WEIGHT = 15;

export const SCORING_MODEL_ID = 'ap-world-mcq-saq-dbq-leq-v1' as const;

export const MODEL_NOTE =
  'Illustrative practice model: MCQ 0–55 (40%) + SAQ total 0–9 (20%) + DBQ 0–7 (25%) + LEQ 0–6 (15%). Composite = (MCQ/55)×40 + (SAQ/9)×20 + (DBQ/7)×25 + (LEQ/6)×15. Official College Board cutoffs are unpublished and vary by year.';

export const DISCLAIMER =
  'This calculator provides an unofficial score estimate. Actual AP scores are determined by the College Board using its official scoring procedures and exam-specific standards.';

export const RESULT_DISCLAIMER =
  'Your estimated AP score is unofficial. Actual score boundaries and scoring decisions may vary by examination year.';

export const GUIDANCE_NOTE =
  'Enter estimated MCQ correct count, three SAQ rubric scores, DBQ, and LEQ. Composite (0–100) and estimated AP® score (1–5) appear when every field is set.';

export const MCQ_TIP =
  'Enter the number of multiple-choice questions you answered correctly out of 55.';

export const DBQ_TIP =
  'DBQ score is your performance on the document-based essay rubric (0–7).';

export const LEQ_TIP =
  'LEQ score is your performance on the long-essay rubric (0–6).';

/**
 * Configurable illustrative AP 1–5 boundaries (higher score wins at lower edge).
 * Not official College Board cutoffs.
 */
export const AP_SCORE_BOUNDARIES = [
  { ap: 5 as const, minComposite: 92, maxComposite: 100, label: 'Extremely well qualified' },
  { ap: 4 as const, minComposite: 80, maxComposite: 91.99, label: 'Well qualified' },
  { ap: 3 as const, minComposite: 67, maxComposite: 79.99, label: 'Qualified' },
  { ap: 2 as const, minComposite: 44, maxComposite: 66.99, label: 'Possibly qualified' },
  { ap: 1 as const, minComposite: 0, maxComposite: 43.99, label: 'No recommendation' },
] as const;

/** Alias for threshold loops (higher minComposite first). */
export const AP_THRESHOLDS = AP_SCORE_BOUNDARIES;

/** Illustrative design-reference distribution — not verified current-year CB stats. */
export const SCORE_DISTRIBUTION_ILLUSTRATIVE = [
  { ap: 5, percent: 13.9, recommendation: 'Extremely well qualified' },
  { ap: 4, percent: 23.4, recommendation: 'Very well qualified' },
  { ap: 3, percent: 17.0, recommendation: 'Qualified' },
  { ap: 2, percent: 26.5, recommendation: 'Possibly qualified' },
  { ap: 1, percent: 19.2, recommendation: 'No recommendation' },
] as const;

export const DISTRIBUTION_NOTE =
  'Illustrative reference percentages from the design brief — not verified current College Board statistics. Distributions change year to year.';

export const DISTRIBUTION_SOURCE_URL =
  'https://apstudents.collegeboard.org/courses/ap-world-history-modern';

export const AP_WORLD_UNITS = [
  {
    period: '1200–1450',
    units: [
      'Unit 1: The Global Tapestry',
      'Unit 2: Networks of Exchange',
    ],
  },
  {
    period: '1450–1750',
    units: [
      'Unit 3: Land-Based Empires',
      'Unit 4: Transoceanic Interconnections',
    ],
  },
  {
    period: '1750–1900',
    units: [
      'Unit 5: Revolutions',
      'Unit 6: Consequences of Industrialization',
    ],
  },
  {
    period: '1900–present',
    units: [
      'Unit 7: Global Conflict',
      'Unit 8: Cold War and Decolonization',
      'Unit 9: Globalization',
    ],
  },
] as const;

export interface ApWorldInput {
  mcq: string;
  saq1: string;
  saq2: string;
  saq3: string;
  dbq: string;
  leq: string;
}

export interface ApWorldResult {
  mcq: number;
  saq1: number;
  saq2: number;
  saq3: number;
  saqTotal: number;
  dbq: number;
  leq: number;
  mcqContribution: number;
  saqContribution: number;
  dbqContribution: number;
  leqContribution: number;
  composite: number;
  compositeDisplay: string;
  overallPercent: number;
  totalRawPoints: number;
  totalRawMax: number;
  apScore: 1 | 2 | 3 | 4 | 5;
  qualification: string;
  interpretation: string;
  summaryText: string;
  explanation: string;
}

export interface ApWorldFieldErrors {
  form?: string;
  mcq?: string;
  saq1?: string;
  saq2?: string;
  saq3?: string;
  dbq?: string;
  leq?: string;
}

export function createDefaultInput(): ApWorldInput {
  return {
    mcq: '',
    saq1: '',
    saq2: '',
    saq3: '',
    dbq: '',
    leq: '',
  };
}

export function createEmptyInput(): ApWorldInput {
  return createDefaultInput();
}

export function createBlankInput(): ApWorldInput {
  return createDefaultInput();
}
