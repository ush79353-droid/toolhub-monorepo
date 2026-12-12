/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 shares buy 50 sell 60 at 1% commissions',
  inputs: {
    numberOfShares: 100,
    buyingPrice: 50,
    buyingCommissionPercent: 1,
    sellingPrice: 60,
    sellingCommissionPercent: 1,
  },
  outputs: {
    grossPurchaseCost: 5000,
    buyingCommissionAmount: 50,
    netBuyingCost: 5050,
    grossSaleProceeds: 6000,
    sellingCommissionAmount: 60,
    netSellingProceeds: 5940,
    profit: 890,
    roiPercent: 17.62376237623762,
    breakEvenSellingPrice: 51.01010101010101,
  },
  prose:
    'Buying 100 shares at 50 with 1% commission and selling at 60 with 1% commission yields a profit of 890 and an ROI of about 17.6238%.',
} as const;
