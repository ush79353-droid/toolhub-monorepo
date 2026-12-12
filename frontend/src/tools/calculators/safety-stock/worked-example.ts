/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Safety stock from max and average demand',
  inputs: {
    maxDailyUsage: 100,
    maxLeadTime: 10,
    averageDailyUsage: 50,
    averageLeadTime: 7,
  },
  outputs: {
    safetyStock: 650,
    reorderPoint: 1000,
    formattedSafetyStock: '650',
    formattedReorderPoint: '1,000',
  },
  prose:
    'With max daily usage 100 over 10 days and average usage 50 over 7 days, safety stock is 650 units and the reorder point is 1,000 units.',
} as const;
