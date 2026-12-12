/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 mL tube, 10% wastage, pea-sized × 2 brushes × 4 people',
  inputs: {
    capacityMl: 100,
    wastagePercent: 10,
    portionMl: 0.25,
    brushesPerPerson: 2,
    people: 4,
    periodDays: 30,
  },
  outputs: {
    usableCapacityMl: 90,
    wastedCapacityMl: 10,
    dailyConsumptionMl: 2,
    weeklyConsumptionMl: 14,
    monthlyConsumptionMl: 60,
    yearlyConsumptionMl: 730,
    periodConsumptionMl: 60,
    tubeDurabilityDays: 45,
    tubeDurabilityWeeks: 6.428571428571429,
    tubeDurabilityMonths: 1.5,
    tubesRequiredPeriod: 1,
    monthlyTubesRequired: 1,
    yearlyTubesRequired: 9,
  },
  prose:
    'A 100 mL tube with 10% wastage (90 mL usable) lasts 45 days when four people each brush twice daily with a 0.25 mL pea-sized portion (2 mL/day).',
} as const;
