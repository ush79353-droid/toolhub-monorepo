/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 reserves on 1000 deposits',
  inputs: {
    reserves: 100,
    deposits: 1000,
  },
  outputs: {
    reserveRatioPercent: 10,
    unreservedFunds: 900,
    moneyMultiplier: 10,
  },
  prose:
    'With reserves of 100 and deposits of 1000, the reserve ratio is 10%, unreserved funds are 900, and the simple money multiplier is 10.',
} as const;
