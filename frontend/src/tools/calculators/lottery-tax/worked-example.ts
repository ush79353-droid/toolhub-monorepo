/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lump sum from a billion-dollar annuity at 52%',
  inputs: {
    annuityAmount: 1200000000,
    lumpSumPercent: 52,
  },
  outputs: {
    lumpSum: 624000000,
  },
  prose:
    'A 1,200,000,000 annuity cash option at 52% yields a lump sum of 624,000,000.',
} as const;
