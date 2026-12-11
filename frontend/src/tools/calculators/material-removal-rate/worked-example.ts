/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Turning material removal rate',
  inputs: {
    operation: 'turning' as const,
    params: {
      dp: 2,
      fr: 0.2,
      vc: 100,
    },
  },
  outputs: {
    mrrMm3PerMin: 40,
  },
  prose:
    'Turning with depth of cut 2, feed 0.2, and cutting speed 100 gives MRR of 40 mm³/min.',
} as const;
