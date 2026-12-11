/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Loss ratio with claims and adjustment expenses',
  inputs: {
    premiumsEarned: 1000,
    claimsPaid: 500,
    lossAdjustmentExpenses: 30,
  },
  outputs: {
    totalLossRelatedCosts: 530,
    lossRatio: 53,
    premiumsRemaining: 470,
  },
  prose:
    'With 1,000 in earned premiums, 500 in claims paid, and 30 in loss adjustment expenses, total loss-related costs are 530, the loss ratio is 53%, and 470 remains after those costs.',
} as const;
