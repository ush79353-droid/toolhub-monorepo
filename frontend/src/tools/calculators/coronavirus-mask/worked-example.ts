/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Disposable surgical masks for a 30-day plan',
  inputs: {
    maskType: 'surgical' as const,
    usageModel: 'disposable' as const,
    masksPerActiveDay: 2,
    activeDaysPerWeek: 5,
    planningDays: 30,
    pricePerMask: 0.5,
    currency: 'USD' as const,
    existingInventory: 5,
  },
  outputs: {
    activeUsageDays: 21.42857142857143,
    totalMaskUsage: 43,
    additionalMasksToBuy: 38,
    totalPurchaseCost: 19,
    estimatedWeeklyUsage: 10,
    estimatedAnnualUsage: 520,
  },
  prose:
    'Planning 30 days at 2 masks per active day for 5 days/week with 5 masks already on hand means about 43 uses and buying 38 more masks for a $19 purchase cost.',
} as const;
