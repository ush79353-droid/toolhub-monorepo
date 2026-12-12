/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Future value of 10,000 at 10% for 2 years',
  inputs: {
    interestRatePercent: 10,
    years: 2,
    months: 0,
    compounding: 'yearly' as const,
    presentValue: 10_000,
    futureValue: 0,
    sourceField: 'presentValue' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    presentValue: 10_000,
    futureValue: 12100.000000000002,
    termYears: 2,
    compoundsPerYear: 1,
    formattedPresentValue: '10,000.00',
    formattedFutureValue: '12,100.00',
  },
  prose:
    'A present value of 10,000.00 at 10% yearly interest for 2 years grows to a future value of 12,100.00.',
} as const;
