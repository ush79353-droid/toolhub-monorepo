/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly compounding growth over 10 years',
  inputs: {
    initialInvestment: 10000,
    rateOfReturnPercent: 5,
    termYears: 10,
    compounding: 'monthly' as const,
    inflationRatePercent: 0,
    contributionFrequency: 'never' as const,
    contributionAmount: 0,
    contributionTiming: 'end' as const,
    currency: 'PKR' as const,
  },
  outputs: {
    finalBalance: 16470.09,
    investmentReturn: 6470.09,
  },
  prose:
    'An initial investment of 10000 at 5% with monthly compounding for 10 years grows to a final balance of 16470.09, for an investment return of 6470.09.',
} as const;
