/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rise 1 over run 20',
  inputs: {
    rise: 1,
    run: 20,
  },
  outputs: {
    riseM: 1,
    runM: 20,
    grade: 0.05,
    gradePercent: 5,
    angleDeg: 2.8624,
    ratioText: '1 in 20',
  },
  prose:
    'A rise of 1 over a run of 20 is a 0.05 grade (5%, 1 in 20), or about 2.8624°.',
} as const;
