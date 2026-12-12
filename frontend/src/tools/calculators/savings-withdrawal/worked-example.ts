/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Rs100,000 nest egg, Rs500 monthly at 2%',
  inputs: {
    balance: 100_000,
    withdrawalAmount: 500,
    annualInterestRatePercent: 2,
    firstWithdrawalDate: { y: 2026, m: 11, d: 18 },
  },
  outputs: {
    years: 20,
    months: 4,
    withdrawalCount: 244,
    monthlyWithdrawal: 500,
    totalWithdrawal: 121740.97451782675,
    interestEarned: 21740.974517826766,
    balanceAtFirstWithdrawal: 100000,
    balanceAfterLastWithdrawal: 0,
    lastWithdrawalDate: { y: 2047, m: 2, d: 18 },
    neverDepletes: false,
    timelineSummary:
      'Your savings will last for 20 year(s) and 4 month(s) from the first day of withdrawal.',
  },
  prose:
    'Withdrawing Rs500 per month from a Rs100,000 balance at 2% annual interest starting 18 Nov 2026 lasts 20 years and 4 months (244 withdrawals), with Rs121,740.97 total withdrawn and Rs21,740.97 interest earned.',
} as const;
