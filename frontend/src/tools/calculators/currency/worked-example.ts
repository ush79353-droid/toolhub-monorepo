/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'USD to EUR at stored rates',
  inputs: {
    amount: 100,
    from: 'USD',
    to: 'EUR',
    rates: {
      USD: 1,
      EUR: 0.85,
      JPY: 150,
      GBP: 0.75,
    },
  },
  outputs: {
    amount: 100,
    convertedAmount: 85,
    rateFromTo: 0.85,
    rateToFrom: 1.1764705882352942,
    sameCurrency: false,
  },
  prose:
    'Converting 100 USD to EUR at a USD→EUR rate of 0.85 yields 85 EUR.',
} as const;
