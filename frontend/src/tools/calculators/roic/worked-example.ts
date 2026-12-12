/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ROIC from EBIT, tax, equity, and debt',
  inputs: {
    ebit: 500000,
    taxRatePercent: 25,
    equity: 1200000,
    debt: 800000,
  },
  outputs: {
    nopat: 375000,
    investedCapital: 2000000,
    roicPercentage: 18.75,
    returnPerCapitalUnit: 0.1875,
  },
  prose:
    'With EBIT of 500,000, a 25% tax rate, equity of 1,200,000, and debt of 800,000, NOPAT is 375,000 on 2,000,000 of invested capital for an 18.75% ROIC.',
} as const;
