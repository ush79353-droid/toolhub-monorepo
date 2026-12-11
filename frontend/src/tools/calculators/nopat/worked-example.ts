/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simple NOPAT at 30% tax',
  inputs: {
    operatingProfit: 500_000,
    taxRatePercent: 30,
  },
  outputs: {
    nopat: 350_000,
  },
  prose:
    'Operating profit of 500,000 at a 30% tax rate yields NOPAT of 350,000.',
} as const;
