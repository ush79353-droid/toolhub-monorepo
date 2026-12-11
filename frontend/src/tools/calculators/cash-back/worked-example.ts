/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5% cashback on a $500 purchase',
  inputs: {
    purchaseAmount: 500,
    cashbackPercentage: 5,
    hasCashbackLimit: false,
  },
  outputs: {
    purchaseAmount: 500,
    cashbackPercentage: 5,
    calculatedCashback: 25,
    actualCashback: 25,
    effectiveCashbackRate: 5,
    effectivePurchaseCost: 475,
    cashbackLimitApplied: false,
  },
  prose:
    'A $500 purchase at 5% cashback earns $25, so the effective purchase cost is $475.',
} as const;
