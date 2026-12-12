/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2 hours as a percentage of 8 hours',
  inputs: {
    firstAmount: 2,
    firstUnit: 'hours' as const,
    secondAmount: 8,
    secondUnit: 'hours' as const,
    precision: 2 as const,
  },
  outputs: {
    percentage: 25,
    firstSeconds: 7200,
    secondSeconds: 28800,
    formattedPrimary: '25.00',
    explanation: '2.00 hours is 25.00% of 8.00 hours',
  },
  prose:
    '2 hours is 25.00% of 8 hours (7,200 s out of 28,800 s).',
} as const;
