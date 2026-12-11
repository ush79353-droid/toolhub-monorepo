/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$2500/month for 6 months',
  inputs: {
    monthlyExpenses: 2500,
    monthsDesired: 6,
    currentSavings: null,
    currency: 'USD' as const,
  },
  outputs: {
    emergencyFund: 15000,
    annualExpenses: 30000,
    dailyExpenses: 83.33,
  },
  prose:
    'With monthly expenses of $2500 and a 6-month target, the emergency fund goal is $15000 (about $83.33/day, $30000/year).',
} as const;
