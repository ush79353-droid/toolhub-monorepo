/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EBIT from revenue and operating expenses',
  inputs: {
    revenue: 50000,
    operatingExpenses: 24000,
  },
  outputs: {
    ebit: 26000,
  },
  prose:
    'With revenue of 50,000 and operating expenses of 24,000, EBIT is 26,000.',
} as const;
