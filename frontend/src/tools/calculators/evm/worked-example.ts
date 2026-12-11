/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Earned value with schedule and cost variance',
  inputs: {
    scheduledProgressPercent: 50,
    actualProgressPercent: 40,
    budget: 100000,
    costs: 45000,
    currency: 'USD' as const,
  },
  outputs: {
    plannedValue: 50000,
    earnedValue: 40000,
    actualCost: 45000,
    costVariance: -5000,
    scheduleVariance: -10000,
    costPerformanceIndex: 0.89,
    schedulePerformanceIndex: 0.8,
  },
  prose:
    'With a 100,000 budget at 50% scheduled and 40% actual progress and costs of 45,000, PV is 50,000, EV is 40,000, CV is -5,000, SV is -10,000, CPI is 0.89, and SPI is 0.8.',
} as const;
