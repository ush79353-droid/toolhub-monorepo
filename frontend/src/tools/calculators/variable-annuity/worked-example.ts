/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '35-year monthly due accumulation at 12%',
  inputs: {
    startingBalance: 10000,
    contribution: 100,
    lengthYears: 35,
    paymentFrequency: 'monthly' as const,
    compoundingFrequency: 'yearly' as const,
    annuityType: 'due' as const,
    rateOfReturnPercent: 12,
    annualGrowthPercent: 0,
    annualIncome: 0,
    incomeGrowthPercent: 10,
    inflationPercent: 0,
    filingStatus: 'single' as const,
  },
  outputs: {
    finalBalance: 1079079.3082995717,
    totalReturn: 1027079.3082995717,
    numberOfContributions: 420,
    totalContribution: 42000,
    finalBalanceTaxable: 746260.0611366794,
  },
  prose:
    'With PKR 10,000 starting balance, PKR 100 monthly contributions (due), 12% return, and a 35-year horizon, the final balance before tax is about PKR 1,079,079.31 and the taxable-path balance is about PKR 746,260.06.',
} as const;