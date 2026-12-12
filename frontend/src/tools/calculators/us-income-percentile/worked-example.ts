/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2024 household income $120,000',
  inputs: {
    incomeType: 'household' as const,
    annualIncome: 120000,
  },
  outputs: {
    percentile: 64.9,
    percentageBelow: 64.9,
    percentageAbove: 35.1,
    rangeStatus: 'inside' as const,
  },
  prose:
    'A 2024 U.S. household income of $120,000 ranks about the 64.9th percentile—higher than roughly 64.9% of households and below about 35.1%.',
} as const;