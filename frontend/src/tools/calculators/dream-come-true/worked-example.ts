/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Zero-interest savings to a 10,000 goal',
  inputs: {
    dreamPrice: 10000,
    initialSavings: 2000,
    monthlySavings: 400,
    annualInterestRate: 0,
    currency: 'USD' as const,
  },
  outputs: {
    timeRequiredMonths: 20,
    timeLabel: '1 year, 8 months',
    goalReachable: true,
    finalSavingsBalance: 10000,
  },
  prose:
    'Saving 400 per month from an initial 2,000 toward a 10,000 goal at 0% interest takes 20 months (1 year, 8 months).',
} as const;
