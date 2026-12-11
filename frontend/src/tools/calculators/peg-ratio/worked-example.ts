/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PEG from P/E 16.129 and 4.8% growth',
  inputs: {
    pricePerShare: 250,
    earningsPerShare: 15.5,
    retentionRatePercent: 60,
    returnOnEquityPercent: 8,
  },
  outputs: {
    peRatio: 16.129032258064516,
    earningsGrowthPercent: 4.8,
    pegRatio: 3.360215053763441,
  },
  prose:
    'A share price of 250 with EPS 15.50 gives P/E ≈ 16.1290; with 60% retention and 8% ROE (growth 4.8%), PEG ≈ 3.3602.',
} as const;
