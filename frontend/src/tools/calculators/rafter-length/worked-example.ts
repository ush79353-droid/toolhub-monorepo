/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3-4-5 rise and run rafter',
  inputs: {
    goal: 'rafterLength' as const,
    basis: 'rise' as const,
    riseM: 3,
    runM: 4,
  },
  outputs: {
    riseM: 3,
    runM: 4,
    pitchRatio: 0.75,
    rafterLengthM: 5,
  },
  prose:
    'A roof with a 3 m rise and 4 m run needs a 5 m rafter (pitch ratio 0.75).',
} as const;
