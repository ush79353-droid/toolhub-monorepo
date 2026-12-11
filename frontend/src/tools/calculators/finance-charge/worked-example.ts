/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Finance charge on 30-day cycle at 18% APR',
  inputs: {
    balance: 1000,
    apr: 18,
    days: 30,
  },
  outputs: {
    financeCharge: 14.794520547945204,
    totalBalanceWithCharge: 1014.7945205479452,
    dailyFinanceCharge: 0.4931506849315068,
    periodInterestRate: 1.4794520547945205,
    formattedFinanceCharge: '14.79',
    formattedTotal: '1,014.79',
  },
  prose:
    'A balance of 1,000 at 18% APR over 30 days incurs a finance charge of 14.794520547945204 (14.79), for a total of 1,014.79.',
} as const;
