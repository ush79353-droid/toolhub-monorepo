/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Payoff time for fixed monthly payment',
  inputs: {
    balance: 2000,
    aprPercent: 18,
    monthlyPayment: 100,
    currency: 'PKR' as const,
  },
  outputs: {
    years: 1,
    months: 11,
    days: 29,
    totalPaid: 2395.6535443312164,
    neverPaysOff: false,
  },
  prose:
    'A Rs2,000 balance at 18% APR with a Rs100 monthly payment is paid off in 1 year, 11 months, and 29 days, for a total of about Rs2,395.65 paid.',
} as const;
