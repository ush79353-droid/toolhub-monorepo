/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '(4+3+6)×10 → 130 items',
  inputs: {
    basicStockDays: 4,
    safetyStockDays: 3,
    leadTimeDays: 6,
    unitSalesPerDay: 10,
  },
  outputs: {
    totalCoverageDays: 13,
    basicStockUnits: 40,
    safetyStockUnits: 30,
    leadTimeDemand: 60,
    reorderPointExact: 130,
    reorderPointItems: 130,
    summaryText: '130 items · 13 days × 10/day',
  },
  prose:
    'With 4 basic stock days, 3 safety stock days, 6 lead-time days, and 10 units sold per day, the reorder point is 130 items (13 days of coverage).',
} as const;
