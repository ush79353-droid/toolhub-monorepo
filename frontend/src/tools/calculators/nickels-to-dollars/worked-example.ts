/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20 nickels to dollars',
  inputs: {
    nickels: 20n,
  },
  outputs: {
    cents: 100n,
    dollarsDisplay: '1.00',
    exact: true,
  },
  prose:
    '20 nickels equal $1.00 (20 × $0.05 = 100 cents).',
} as const;
