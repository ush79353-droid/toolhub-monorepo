/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rs. 100,000 monthly salary (Tax Year 2027)',
  inputs: {
    monthlyIncome: 100_000,
  },
  outputs: {
    yearlyIncome: 1_200_000,
    yearlyTax: 6_000,
    monthlyTax: 500,
    monthlyIncomeAfterTax: 99_500,
    taxYearLabel: '2027',
  },
  prose:
    'A monthly salary of Rs. 100,000 (Rs. 1,200,000 yearly) owes Rs. 6,000 yearly tax and Rs. 500 monthly tax in Tax Year 2027, leaving Rs. 99,500 after tax.',
} as const;
