/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Tax-equivalent yield for a 6% tax-exempt bond at 30% tax',
  inputs: {
    bondYieldPercent: 6,
    marginalTaxRatePercent: 30,
  },
  outputs: {
    taxableEquivalentYieldPercent: 8.571428571428571,
    taxRetentionFactor: 0.7,
    formattedTey: '8.57%',
  },
  prose:
    'A tax-exempt bond yield of 6% at a 30% marginal tax rate has a taxable equivalent yield of 8.57% (retention factor 0.7).',
} as const;
