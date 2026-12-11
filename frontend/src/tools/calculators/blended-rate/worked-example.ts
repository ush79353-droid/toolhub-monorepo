/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two loans blended: $10,000 at 10% and $200 at 5%',
  inputs: {
    entries: [
      { id: 'a', balance: 10000, rate: 10 },
      { id: 'b', balance: 200, rate: 5 },
    ],
  },
  outputs: {
    totalBalance: 10200,
    blendedRate: 9.901960784313726,
    totalAnnualInterest: 1010,
    estimatedMonthlyInterest: 84.16666666666667,
    includedLoans: 2,
    minimumRate: 5,
    maximumRate: 10,
  },
  prose:
    'Loans of $10,000 at 10% and $200 at 5% blend to a 9.901960784313726% rate on $10,200 total balance, with about $1,010 annual interest.',
} as const;
