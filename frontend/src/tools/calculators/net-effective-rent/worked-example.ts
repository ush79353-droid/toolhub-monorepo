/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '36-month lease with free rent and allowance',
  inputs: {
    leaseMonths: 36,
    grossMonthlyRent: 5000,
    rentFreeMonths: 2,
    tenantAllowance: 10000,
    operatingCostMonthlyFixed: 200,
    operatingCostsPercent: 5,
  },
  outputs: {
    grossLeaseValue: 180000,
    rentFreeValue: 10000,
    totalMonthlyOperatingCost: 450,
    totalOperatingCostLease: 16200,
    netLeaseValue: 143800,
    netEffectiveRentMonthly: 3994.4444444444443,
    netEffectiveRentAnnual: 47933.33333333333,
  },
  prose:
    'A 36-month lease at 5,000/month with 2 rent-free months, a 10,000 tenant allowance, and 450/month operating costs has a net lease value of 143,800 and net effective rent of about 3,994.44 per month (47,933.33 annual).',
} as const;
