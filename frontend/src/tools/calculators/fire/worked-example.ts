/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Traditional FIRE plan from age 30 to 45',
  inputs: {
    currentAge: 30,
    retirementAge: 45,
    lifeExpectancy: 85,
    annualIncome: 80000,
    annualExpenses: 40000,
    currentSavings: 10000,
    investmentReturnPercent: 5,
    expenseInflationPercent: 2.5,
    salaryGrowthPercent: 2.5,
    safeWithdrawalRatePercent: 4,
    method: 'traditional-fire' as const,
    currency: 'USD' as const,
  },
  outputs: {
    yearsUntilRetirement: 15,
    retirementDuration: 40,
    annualExpensesAtRetirement: 57931.926659924386,
    fireNumber: 1448298.1664981097,
    futureValueOfCurrentSavings: 20789.28179411369,
    requiredAnnualSavings: 66154.02729970418,
    requiredMonthlySavings: 5390.393920116856,
    requiredSavingsRatePercent: 70.73823277284423,
    status: 'on-track',
    statusLabel: 'On Track',
    summaryText:
      'Based on your current age, expenses, savings, and expected investment return, you need approximately $1,448,298.17 to achieve financial independence at age 45. That implies about $66,154.03 saved each year (70.74% of current income).',
  },
  prose:
    'At age 30 targeting retirement at 45 with $40,000 expenses, $10,000 savings, 5% return, 2.5% inflation, and a 4% withdrawal rate, the FIRE number is 1,448,298.1664981097 and required annual savings are about 66,154.03.',
} as const;
