/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 at 8% monthly for 20 years (no contributions)',
  inputs: {
    initialDeposit: 1000,
    interestRatePercent: 8,
    termYears: 20,
    termMonths: 0,
    compoundFrequency: 'monthly' as const,
    contributionFrequency: 'monthly' as const,
    contributionAmount: 0,
    contributionTiming: 'beginning' as const,
    annualContributionGrowthPercent: 0,
    periodicContributionGrowthPercent: 0,
    currency: 'PKR',
  },
  outputs: {
    finalBalance: 4926.8,
    totalCompoundedGrowth: 3926.8,
    totalDeposits: 1000,
    additionalPrincipal: 0,
    formattedFinalBalance: '4,926.80',
    formattedTotalCompoundedGrowth: '3,926.80',
  },
  prose:
    'An initial deposit of 1,000.00 compounding monthly at 8% for 20 years grows to 4,926.80, a compounded growth of 3,926.80.',
} as const;
