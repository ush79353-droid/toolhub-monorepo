/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Retention from existing, new, and total customers',
  inputs: {
    existingCustomers: 1000,
    newCustomers: 200,
    totalCustomers: 1100,
  },
  outputs: {
    retainedCustomers: 900,
    retentionRatePercent: 90,
    attritionRatePercent: 10,
    retentionDisplay: '90',
    attritionDisplay: '10',
  },
  prose:
    'With 1,000 existing customers, 200 new customers, and 1,100 total customers at period end, 900 were retained for a 90% retention rate (10% attrition).',
} as const;
