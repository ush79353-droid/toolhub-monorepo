/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EPS growing from $2.50 to $4.00 over 3 periods',
  inputs: {
    initialEps: 2.5,
    finalEps: 4,
    numberOfPeriods: 3,
  },
  outputs: {
    absoluteEpsChange: 1.5,
    totalGrowthPercentage: 60,
    compoundGrowthRate: 16.96070952851465,
    warning: null,
    formattedAbsoluteChange: '1.50',
    formattedTotalGrowth: '60.00',
    formattedCagr: '16.96',
  },
  prose:
    'EPS rising from $2.50 to $4.00 over 3 periods is 60.00% total growth, or a 16.96% compound growth rate per period.',
} as const;
