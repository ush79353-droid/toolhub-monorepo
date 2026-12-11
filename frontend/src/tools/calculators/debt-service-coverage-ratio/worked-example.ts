/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'DSCR from amortizing loan and monthly NOI',
  inputs: {
    principal: 1000000,
    annualRatePercent: 4,
    termMonths: 240,
    monthlyNoi: 9000,
  },
  outputs: {
    monthlyDebtService: 6059.803292994095,
    dscr: 1.4851967241915505,
    display: '1.49',
  },
  prose:
    'A 1,000,000 loan at 4% for 240 months has a monthly payment of 6059.803292994095; with monthly NOI of 9000, DSCR is 1.49×.',
} as const;
