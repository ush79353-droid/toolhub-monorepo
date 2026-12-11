/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cost with 25% margin and 10% discount',
  inputs: {
    cost: 100,
    baseMarginPercent: 25,
    baseMarkupPercent: null,
    baseRevenue: null,
    driver: 'margin' as const,
    discountPercent: 10,
  },
  outputs: {
    baseRevenue: 133.33333333333334,
    baseMarginPercent: 25,
    baseMarkupPercent: 33.33333333333333,
    priceAfterDiscount: 120.00000000000001,
    profit: 20.000000000000014,
    trueMarginPercent: 16.66666666666668,
    trueMarkupPercent: 20.000000000000014,
  },
  prose:
    'A cost of 100 with a 25% margin and 10% discount yields base revenue of 133.33333333333334, a price after discount of 120.00000000000001, profit of 20.000000000000014, true margin of 16.66666666666668%, and true markup of 20.000000000000014%.',
} as const;
