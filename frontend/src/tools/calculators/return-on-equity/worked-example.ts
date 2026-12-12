/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ROE from net profit and equity',
  inputs: {
    netProfit: 35000,
    shareholdersEquity: 450000,
  },
  outputs: {
    roePercentage: 7.777777777777778,
    returnPerEquityUnit: 0.07777777777777778,
    hasNegativeEquity: false,
  },
  prose:
    'With net profit of 35,000 and shareholders equity of 450,000, ROE is 7.777777777777778% (about 0.0778 return per equity unit).',
} as const;
