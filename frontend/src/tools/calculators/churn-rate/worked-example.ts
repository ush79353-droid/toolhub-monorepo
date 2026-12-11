/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5% churn from 50 lost of 1000 customers',
  inputs: {
    startingCustomers: 1000,
    customersLost: 50,
  },
  outputs: {
    churnRatePercent: 5,
    customerLifetimePeriods: 20,
    churnRateDisplay: '5',
    lifetimeDisplay: '20',
  },
  prose:
    'Losing 50 of 1000 starting customers is a 5% churn rate, implying an average customer lifetime of 20 periods.',
} as const;
