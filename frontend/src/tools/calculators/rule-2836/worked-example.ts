/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '28/36 ratios within guidelines',
  inputs: {
    housingCosts: 1200,
    monthlyIncome: 5000,
    otherDebts: 400,
  },
  outputs: {
    frontEndRatio: 24,
    totalMonthlyDebt: 1600,
    backEndRatio: 32,
  },
  prose:
    'With $1,200 housing costs, $5,000 gross monthly income, and $400 other debts, the front-end ratio is 24% and the back-end ratio is 32%.',
} as const;
