/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly business budget with mixed income periods',
  inputs: {
    currency: 'PKR' as const,
    income1: { amount: 10000, period: 'month' as const },
    income2: { amount: 12000, period: 'year' as const },
    interestIncome: { amount: 600, period: 'year' as const },
    dividends: { amount: 100, period: 'month' as const },
    furniture: 5000,
    startingInventory: 3000,
    managerSalary: { amount: 2000, period: 'month' as const },
    rent: { amount: 1500, period: 'month' as const },
    utilities: { amount: 1200, period: 'year' as const },
  },
  outputs: {
    totalOperatingIncome: 11000,
    totalNonOperatingIncome: 150,
    totalOneTimeCosts: 8000,
    totalSalaries: 2000,
    totalMonthlyExpenses: 1600,
    initialInvestment: 8000,
    totalIncome: 11150,
    totalExpenses: 3600,
    budgetBalance: 7550,
    totalIncomeDisplay: 'PKR\u00a011,150.00',
    totalExpensesDisplay: 'PKR\u00a03,600.00',
    budgetBalanceDisplay: 'PKR\u00a07,550.00',
  },
  prose:
    'With PKR 11,150.00 monthly income and PKR 3,600.00 monthly expenses (plus PKR 8,000.00 one-time setup), the budget balance is PKR 7,550.00 per month.',
} as const;
