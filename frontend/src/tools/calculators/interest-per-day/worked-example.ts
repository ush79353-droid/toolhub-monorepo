/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Daily interest on a loan balance',
  inputs: {
    loanBalance: 100000,
    annualInterestRatePercent: 7.3,
  },
  outputs: {
    interestPerDay: 19.999999999999996,
    interestRatePerDayPercent: 0.02,
    formattedInterestPerDay: '20.00',
    formattedDailyRatePercent: '0.02',
  },
  prose:
    'A loan balance of 100,000 at 7.3% annual interest accrues 20.00 per day at a daily rate of 0.02%.',
} as const;
