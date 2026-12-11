/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Airline miles at 1.5 cents each',
  inputs: {
    miles: 1000,
    valuePerMileUSD: 0.015,
  },
  outputs: {
    dollarValue: 15,
  },
  prose:
    '1000 airline miles valued at $0.015 per mile are worth $15.',
} as const;
