/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mixed BASDAI ratings',
  inputs: {
    q1: 2,
    q2: 4,
    q3: 6,
    q4: 8,
    q5: 5,
    q6: 7,
  },
  outputs: {
    score: 5.2,
    band: 'active',
    bandLabel:
      '≥4 — commonly discussed as higher disease activity (educational)',
    formattedScore: '5.2',
  },
  prose:
    'With fatigue 2, AS pain 4, other joint pain 6, tenderness 8, morning stiffness severity 5 and duration 7, the BASDAI score is 5.2 (active).',
} as const;
