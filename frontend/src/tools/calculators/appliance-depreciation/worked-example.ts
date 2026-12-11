/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Refrigerator declining balance at 4 years',
  inputs: {
    applianceType: 'refrigerator' as const,
    method: 'declining-balance' as const,
    startingValue: 1000,
    ageYears: 4,
    annualRatePercent: 10,
    usefulLifeYears: 10,
    residualValue: 0,
    originalPurchasePrice: null,
    condition: 'good' as const,
    currency: 'USD' as const,
  },
  outputs: {
    currentValue: 656.1000000000001,
    accumulatedDepreciation: 343.89999999999986,
    remainingPercentage: 65.61000000000001,
    depreciatedPercentage: 34.389999999999986,
  },
  prose:
    'A refrigerator bought for 1000 depreciates at 10% declining balance for 4 years to a current value of about 656.10 (remaining 65.61%).',
} as const;
