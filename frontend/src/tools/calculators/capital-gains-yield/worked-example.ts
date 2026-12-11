/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Capital gains yield from bought and current price',
  inputs: {
    boughtPrice: 100,
    currentPrice: 150,
    currency: 'USD' as const,
  },
  outputs: {
    capitalGains: 50,
    capitalGainsYieldPercent: 50,
    formattedCapitalGains: '50.00',
    formattedYieldPercent: '50',
  },
  prose:
    'Buying at 100 and selling at 150 produces capital gains of 50.00 and a capital gains yield of 50%.',
} as const;
