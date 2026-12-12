/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'NI 2M, dividends 1M, equity 10M → SGR 10%',
  inputs: {
    netIncome: 2_000_000,
    dividendsPaid: 1_000_000,
    shareholdersEquity: 10_000_000,
  },
  outputs: {
    retainedEarnings: 1_000_000,
    retentionRatioPercent: 50,
    returnOnEquityPercent: 20,
    sustainableGrowthRatePercent: 10,
    formattedSgr: '10.00%',
  },
  prose:
    'With net income 2,000,000, dividends 1,000,000, and equity 10,000,000, retention is 50%, ROE is 20%, and the sustainable growth rate is 10.00%.',
} as const;
