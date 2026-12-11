/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Perfect AP Biology practice composite',
  inputs: {
    multipleChoice: 60,
    q1: 10,
    q2: 10,
    q3: 4,
    q4: 4,
    q5: 4,
  },
  outputs: {
    multipleChoice: 60,
    q1: 10,
    q2: 10,
    q3: 4,
    q4: 4,
    q5: 4,
    frqTotal: 32,
    mcWeighted: 60,
    frqWeighted: 60,
    composite: 120,
    apScore: 5 as const,
    qualification: 'Extremely well qualified',
    summaryText: 'AP® 5 · composite 120/120',
  },
  prose:
    'A perfect AP Biology practice exam (MC 60 and FRQ 10+10+4+4+4) yields composite 120 and an estimated AP® score of 5.',
} as const;
