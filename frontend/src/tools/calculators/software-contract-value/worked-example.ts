/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 seats at $50 with 20% off for 2 years',
  inputs: {
    retailPrice: 50,
    seats: 10,
    discountPercent: 20,
    durationYears: 2,
    durationMonths: 0,
    currency: 'USD' as const,
  },
  outputs: {
    discountAmount: 10,
    discountedPrice: 40,
    monthlyCost: 400,
    annualCost: 4800,
    contractMonths: 24,
    contractValue: 9600,
  },
  prose:
    'Ten seats at a $50 retail monthly price with a 20% discount cost $400 per month; over a 2-year (24-month) contract the total value is $9,600.',
} as const;
