/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual sinking fund for a future target',
  inputs: {
    futureValue: 100_000,
    annualRatePercent: 5,
    compounding: 'annually' as const,
    years: 5,
    months: 0,
    currency: 'PKR' as const,
  },
  outputs: {
    ussfFactor: 0.18097479812826792,
    requiredContribution: 18097.47981282679,
    periodsPerYear: 1,
    totalPeriods: 5,
    durationYears: 5,
    ussfDisplay: '0.1809748',
    contributionDisplay: '18,097.48',
    currency: 'PKR' as const,
  },
  prose:
    'To accumulate 100,000 PKR in 5 years at 5% annual compounding, the USSF factor is 0.1809748 and the required end-of-period contribution is 18,097.48 PKR.',
} as const;
