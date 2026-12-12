/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Sortino ratio with 12% return and 10% downside deviation',
  inputs: {
    averageReturnPercent: 12,
    riskFreeRatePercent: 4,
    downsideDeviation: 10,
  },
  outputs: {
    sortinoRatio: 0.8,
    formattedSortinoRatio: '0.8',
  },
  prose:
    'With a 12% average return, 4% risk-free rate, and 10% downside deviation, the Sortino ratio is 0.8.',
} as const;
