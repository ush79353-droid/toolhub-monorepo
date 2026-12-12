/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Required income for 1,500 monthly rent at 3×',
  inputs: {
    mode: 'required-income' as const,
    monthlyRent: 1500,
    multiplier: 3,
    multipleTenants: false,
    tenantCount: 2,
    split: 'equal' as const,
    sharePercents: [50, 50],
    grossMonthlyIncome: null,
    tenantIncomes: [null, null],
    currency: 'PKR' as const,
  },
  outputs: {
    rentToIncomePercent: 33.33,
    requiredMonthlyIncome: 4500,
    requiredAnnualIncome: 54000,
  },
  prose:
    'At a 3× rent rule, 1,500 monthly rent requires 4,500 monthly income (54,000 annually), or about 33.33% of income spent on rent.',
} as const;
