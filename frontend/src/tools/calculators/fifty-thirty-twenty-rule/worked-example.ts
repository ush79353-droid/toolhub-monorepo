/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '50/30/20 budget from monthly after-tax income',
  inputs: {
    monthlyAfterTaxIncome: 4500,
    currency: 'USD' as const,
  },
  outputs: {
    monthlyIncome: 4500,
    annualIncome: 54000,
    necessitiesMonthly: 2250,
    wantsMonthly: 1350,
    savingsMonthly: 900,
    totalMonthlyAllocated: 4500,
    monthlyRemainingBalance: 0,
  },
  prose:
    'With $4,500 monthly after-tax income, the 50/30/20 rule allocates $2,250 to necessities, $1,350 to wants, and $900 to savings.',
} as const;
