/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly contribution to reach 1,000,000 PKR',
  inputs: {
    goalAmount: 1_000_000,
    startingSavings: 0,
    years: 33,
    annualRate: 0.04,
    compoundPeriodsPerYear: 12,
    contribPeriodsPerYear: 12,
    inflationRate: 0,
    periodicGrowth: 0,
    timing: 'end',
    currency: 'PKR',
    contributionFrequency: 'monthly',
  },
  outputs: {
    requiredContribution: 1218.674081090751,
    totalContributions: 482594.93611193745,
    totalReturn: 517405.06388806255,
    nominalTarget: 1000000,
    startingFutureValue: 0,
    years: 33,
    periods: 396,
    alreadyFunded: false,
    formattedRequiredContribution: '1,218.67',
    formattedTotalContributions: '482,594.94',
    formattedTotalReturn: '517,405.06',
    summary:
      'You need to put aside Rs1,218.67 each month to reach your savings goal.',
  },
  prose:
    'To reach 1,000,000 PKR in 33 years at 4% compounded monthly with end-of-month deposits, you need about 1,218.67 PKR each month (482,594.94 in contributions and 517,405.06 in return).',
} as const;
