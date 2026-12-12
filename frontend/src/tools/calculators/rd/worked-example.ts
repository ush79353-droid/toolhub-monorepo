/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5000/mo for 5 years at 6%',
  inputs: {
    monthlyDeposit: 5000,
    term: 5,
    termUnit: 'years' as const,
    annualRatePercent: 6,
  },
  outputs: {
    months: 60,
    quarters: 20,
    totalDeposits: 300000,
    maturityAmount: 350317.8186504622,
    totalInterest: 50317.8186504622,
  },
  prose:
    'Depositing 5000 per month for 5 years at 6% annual interest with quarterly compounding matures to about 350317.82 after total deposits of 300000.',
} as const;
