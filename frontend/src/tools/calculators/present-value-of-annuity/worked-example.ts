/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ordinary level annuity over three years',
  inputs: {
    paymentAmount: 100,
    interestRatePercent: 5,
    termLength: 3,
    termUnit: 'yrs' as const,
    compoundingFrequency: 'yearly' as const,
    paymentFrequency: 'yearly' as const,
    annuityKind: 'ordinary' as const,
    growthRatePercent: 0,
  },
  outputs: {
    presentValue: 272.324802937048,
    numberOfPeriods: 3,
    termYears: 3,
    periodicRatePercent: 5.000000000000004,
    equivalentInterestRatePercent: 5.000000000000004,
  },
  prose:
    'An ordinary annuity of 100 yearly for 3 years at 5% compounds to a present value of 272.324802937048.',
} as const;
