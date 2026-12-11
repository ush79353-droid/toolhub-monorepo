/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly miles annualized',
  inputs: {
    periodDistanceMiles: 1000,
    period: 'month' as const,
  },
  outputs: {
    annualMiles: 12000,
  },
  prose:
    'Driving 1000 miles per month adds up to 12000 miles per year.',
} as const;
