/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'OCF minus CapEx',
  inputs: {
    operatingCashFlow: 500000,
    capex: 120000,
  },
  outputs: {
    fcf: 380000,
    fcfPerShare: null,
    fcfYieldPercent: null,
    fcfMarginPercent: null,
  },
  prose:
    'Operating cash flow of 500000 minus CapEx of 120000 yields free cash flow of 380000.',
} as const;
