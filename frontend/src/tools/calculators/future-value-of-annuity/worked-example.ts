/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ordinary annuity of $1,000 for 10 years at 6%',
  inputs: {
    paymentAmount: 1000,
    interestRatePercent: 6,
    termLength: 10,
    termUnit: 'yrs' as const,
    compoundingFrequency: 'annually' as const,
    paymentFrequency: 'annually' as const,
    annuityKind: 'ordinary' as const,
    growthRatePercent: 0,
  },
  outputs: {
    futureValue: 13180.794942380897,
    numberOfPeriods: 10,
    periodicRatePercent: 6.000000000000005,
    equivalentInterestRatePercent: 6.000000000000005,
  },
  prose:
    'An ordinary annuity of $1,000 paid annually for 10 years at 6% interest grows to a future value of about $13,180.79.',
} as const;
