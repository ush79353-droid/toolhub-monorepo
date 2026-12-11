/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '35% operating margin',
  inputs: {
    revenue: 1_000_000,
    cogs: 400_000,
    operatingExpenses: 250_000,
  },
  outputs: {
    operatingIncome: 350_000,
    marginPercent: 35,
  },
  prose:
    'With revenue of 1,000,000, COGS of 400,000, and operating expenses of 250,000, operating income is 350,000 and the operating margin is 35%.',
} as const;
