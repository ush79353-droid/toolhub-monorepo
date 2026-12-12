/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Private savings from income, taxes, and consumption',
  inputs: {
    totalIncome: 100_000,
    taxes: 15_000,
    consumption: 70_000,
  },
  outputs: {
    privateSavings: 15_000,
  },
  prose:
    'With total income of 100,000, taxes of 15,000, and consumption of 70,000, private savings are 15,000.',
} as const;
