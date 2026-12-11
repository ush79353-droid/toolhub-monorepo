/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ARV after $50,000 renovation on a $300,000 property',
  inputs: {
    propertyValue: 300000,
    renovationValue: 50000,
    renovationCost: 50000,
    purchaseRulePercent: 70,
  },
  outputs: {
    arv: 350000,
    maximumBid: 195000,
    roiPercent: 42.857142857142854,
    totalInvestment: 245000,
    estimatedGrossProfit: 105000,
  },
  prose:
    'A $300,000 property with $50,000 of renovation value has an ARV of $350,000; at a 70% purchase rule and $50,000 renovation cost the maximum bid is $195,000 (ROI about 42.857142857142854%).',
} as const;
