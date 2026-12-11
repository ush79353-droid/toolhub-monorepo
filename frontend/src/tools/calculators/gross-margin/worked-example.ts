/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Gross margin from revenue and COGS',
  inputs: {
    revenue: 1000,
    cogs: 600,
  },
  outputs: {
    grossProfit: 400,
    marginPercent: 40,
  },
  prose:
    'With revenue of 1000 and COGS of 600, gross profit is 400 and gross margin is 40%.',
} as const;
