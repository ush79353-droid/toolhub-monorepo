/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '40% of 90%',
  inputs: {
    p1: 40,
    p2: 90,
  },
  outputs: {
    result: 36,
    formattedPrimary: '36.00',
  },
  prose: '40% of 90% equals 36% (displayed as 36.00%).',
} as const;
