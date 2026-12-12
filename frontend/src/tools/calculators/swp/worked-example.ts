/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Initial investment for a 10-year monthly SWP',
  inputs: {
    mode: 'initial' as const,
    currency: 'PKR' as const,
    withdrawalAmount: 1000,
    initialInvestment: 0,
    frequency: 'monthly' as const,
    durationYears: 10,
    annualReturnPercent: 5,
    inflationPercent: 0,
    firstWithdrawalDate: { y: 2026, m: 11, d: 21 },
    endBalance: 0,
  },
  outputs: {
    openingBalance: 94674.18928793572,
    periodicWithdrawal: 1000,
    totalWithdrawal: 120000,
    totalReturn: 25325.81071206428,
    numberOfWithdrawals: 120,
    lastWithdrawalDate: 'Oct 21, 2036',
    endingBalance: 0,
    formattedOpening: 'Rs94,674.19',
  },
  prose:
    'To withdraw Rs1,000.00 monthly for 10 years at 5% annual return with zero ending balance, you need an initial SWP investment of Rs94,674.19 (120 withdrawals through Oct 21, 2036).',
} as const;
