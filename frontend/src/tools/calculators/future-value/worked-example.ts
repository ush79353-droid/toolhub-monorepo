/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lump sum growing for 10 periods at 5%',
  inputs: {
    presentValue: 10000,
    periods: 10,
    interestRatePercent: 5,
    includePeriodic: false,
    periodicAmount: 0,
    periodicTiming: 'end' as const,
    currency: 'USD' as const,
  },
  outputs: {
    futureValue: 16288.946267774414,
    totalInterest: 6288.946267774414,
    netContributions: 0,
    formattedFutureValue: '16,288.95',
    formattedTotalInterest: '6,288.95',
  },
  prose:
    'A present value of $10,000 growing for 10 periods at 5% per period reaches a future value of $16,288.95, with $6,288.95 of interest earned.',
} as const;
