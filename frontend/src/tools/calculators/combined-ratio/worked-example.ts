/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Profitable underwriting combined ratio',
  inputs: {
    claimLoss: 40000000,
    lossAdjustments: 5000000,
    premiums: 100000000,
    underwritingExpense: 25000000,
  },
  outputs: {
    lossExpense: 45000000,
    lossRatio: 45,
    expenseRatio: 25,
    combinedRatio: 70,
    underwritingResult: 30000000,
    underwritingMargin: 30,
    status: 'profit',
  },
  prose:
    'With claim losses of 40,000,000, loss adjustments of 5,000,000, premiums of 100,000,000, and underwriting expense of 25,000,000, the combined ratio is 70 (loss ratio 45 + expense ratio 25), a profitable underwriting result of 30,000,000.',
} as const;
