/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$4 RPM with 100,000 daily views',
  inputs: {
    rpm: 4,
    views: 100_000,
    viewsPeriod: 'day' as const,
    grossPeriod: 'day' as const,
    netPeriod: 'month' as const,
    currency: 'USD' as const,
  },
  outputs: {
    grossRevenue: 400,
    netRevenue: 12166.666666666666,
    formattedGrossRevenue: '400.00',
    formattedNetRevenue: '12,166.67',
  },
  prose:
    'At $4 RPM with 100,000 daily views, gross revenue is $400.00 per day and net revenue is $12,166.67 per month.',
} as const;