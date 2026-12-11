/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'EBITDA from operating profit plus A and D',
  inputs: {
    operatingProfit: 100000,
    amortization: 10000,
    depreciation: 20000,
  },
  outputs: {
    ebitda: 130000,
  },
  prose:
    'With operating profit of 100,000, amortization of 10,000, and depreciation of 20,000, EBITDA is 130,000.',
} as const;
