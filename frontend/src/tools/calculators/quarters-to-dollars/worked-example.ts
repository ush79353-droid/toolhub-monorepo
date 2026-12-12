/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '40 quarters to dollars',
  inputs: {
    quarters: 40,
  },
  outputs: {
    cents: 1000,
    dollarsDisplay: '10.00',
    dollarsCurrency: '$10.00',
    exact: true,
    quartersDisplay: '40',
  },
  prose:
    '40 quarters equal $10.00 (1,000 cents).',
} as const;
