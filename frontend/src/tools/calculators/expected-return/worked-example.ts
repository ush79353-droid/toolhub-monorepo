/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two-scenario expected returns for stocks A and B',
  inputs: {
    scenarios: [
      { probability: 60, stockA: 10, stockB: 6 },
      { probability: 40, stockA: -5, stockB: 12 },
    ],
  },
  outputs: {
    expectedReturnA: 4,
    expectedReturnB: 8.4,
    formattedExpectedReturnA: '4',
    formattedExpectedReturnB: '8.4',
    probabilityTotal: 100,
  },
  prose:
    'With a 60% chance of +10%/+6% and a 40% chance of −5%/+12%, the expected returns are 4% for stock A and 8.4% for stock B.',
} as const;
