/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '250 cents to dollars',
  inputs: {
    cents: 250,
  },
  outputs: {
    centsDisplay: '250',
    dollarsDisplay: '2.50',
    dollarsCurrency: '$2.50',
  },
  prose: '250 cents equal $2.50.',
} as const;
