/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Reach $1,000,000 with monthly deposits',
  inputs: {
    targetAmount: 1000000,
    initialSavings: 20000,
    annualInterestRatePercent: 4,
    compoundFrequency: 'monthly' as const,
    additionalDeposit: 1000,
    depositTiming: 'end' as const,
    inflationRatePercent: 2,
    currency: 'USD' as const,
  },
  outputs: {
    yearsToGoal: 35,
    monthsToGoal: 2,
    totalPeriods: 422,
    finalSavings: 1003291.6932690723,
    totalContributions: 422000,
    totalInterest: 561291.6932690723,
    inflationAdjustedValue: 500020.53783040866,
    durationLabel: '35 years and 2 months',
    goalReachable: true,
  },
  prose:
    'With $20,000 saved and $1,000 deposited monthly at 4% interest (end of period), you reach a $1,000,000 goal in about 35 years and 2 months (final savings ≈ $1,003,291.69; inflation-adjusted ≈ $500,020.54 at 2%).',
} as const;
