/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly salary with 10% tax, savings, and expenses',
  inputs: {
    salary: 100000,
    salaryFrequency: 'month',
    taxRatePercent: 10,
    pension: 0,
    pensionFrequency: 'month',
    otherMonthlyIncome: 0,
    otherMonthlyIncomeFrequency: 'month',
    taxRefunds: 0,
    taxRefundsFrequency: 'year',
    otherAnnualIncome: 0,
    otherAnnualIncomeFrequency: 'year',
    savings: [{ amount: 5000, frequency: 'month' }],
    monthlyExpenses: [{ amount: 20000, frequency: 'month' }],
    annualExpenses: [{ amount: 12000, frequency: 'year' }],
    currency: 'PKR',
  },
  outputs: {
    currency: 'PKR',
    monthlyIncome: 90000,
    monthlySavings: 5000,
    monthlyExpenses: 20000,
    annualExpenses: 12000,
    monthlyBudgetBalance: 64000,
    annualBudgetBalance: 768000,
  },
  prose:
    'With a 100,000 PKR monthly salary at 10% tax, 5,000 savings, 20,000 monthly expenses, and 12,000 yearly expenses, the monthly budget balance is 64,000 PKR.',
} as const;
