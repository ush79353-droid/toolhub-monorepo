/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Monthly gross sales',
  inputs: {
    productPrice: 100,
    quantity: 25,
    quantityPeriod: 'month' as const,
    salesReturns: 0,
    salesAllowances: 0,
    salesDiscounts: 0,
  },
  outputs: {
    quantityPeriod: 'month' as const,
    grossInPeriod: 2500,
    deductionsInPeriod: 0,
    netInPeriod: 2500,
    monthlyGross: 2500,
    annualGross: 30000,
    monthlyNet: 2500,
    annualNet: 30000,
  },
  prose:
    'Selling 25 units/month at $100 each yields $2,500 gross (and net) per month, or $30,000 per year, with no deductions.',
} as const;
