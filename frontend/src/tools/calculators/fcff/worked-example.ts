/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FCFF from net income',
  inputs: {
    source: 'net_income' as const,
    sourceValue: 100000,
    depreciation: 20000,
    interest: 10000,
    taxRate: 0.25,
    capex: 30000,
    nwc: 5000,
  },
  outputs: {
    fcff: 92500,
  },
  prose:
    'From net income 100000, D&A 20000, interest 10000 at a 25% tax rate, CapEx 30000, and ΔNWC 5000, FCFF is 92500.',
} as const;
