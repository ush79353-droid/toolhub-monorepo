/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 mL mascara at 90% usable',
  inputs: {
    quantity: 10,
    quantityUnit: 'mL' as const,
    usablePercent: 90,
    price: 15,
    quantityPerAppCanonical: 0.1,
    appsPerUsageDay: 1,
    usageDaysPerWeek: 7,
    startDate: '2024-01-01',
  },
  outputs: {
    usableQuantity: 9,
    theoreticalApplications: 90,
    completeApplications: 90,
    estimatedCalendarLifespanDays: 90,
    costPerApplication: 0.16666666666666666,
    estimatedRunOutDate: '2024-03-31',
  },
  prose:
    'A 10 mL mascara with 90% usable product and 0.1 mL per daily use yields 90 applications lasting 90 days (run-out 2024-03-31) at about $0.17 per application.',
} as const;
