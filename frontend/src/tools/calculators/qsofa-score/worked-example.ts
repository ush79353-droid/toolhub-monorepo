/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'qSOFA with altered mentation and tachypnea',
  inputs: {
    gcsAltered: true,
    rrHigh: true,
    sbpLow: false,
  },
  outputs: {
    score: 2,
    gcsPoints: 1,
    rrPoints: 1,
    sbpPoints: 0,
  },
  prose:
    'Altered mentation and respiratory rate ≥22 with SBP >100 yield qSOFA = 2.',
} as const;
