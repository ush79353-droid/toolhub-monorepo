/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EBT from gross profit, expenses, interest, and other income',
  inputs: {
    grossProfit: 700000,
    operatingExpenses: 200000,
    interestExpenses: 20000,
    otherIncome: 10000,
  },
  outputs: {
    ebt: 490000,
  },
  prose:
    'With gross profit of 700,000, operating expenses of 200,000, interest of 20,000, and other income of 10,000, EBT is 490,000.',
} as const;
