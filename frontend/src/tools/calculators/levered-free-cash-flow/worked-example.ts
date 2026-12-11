/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Levered FCF from EBITDA, CapEx, WC, and debt',
  inputs: {
    ebitda: 500000,
    capex: 120000,
    changeInWc: 30000,
    debtRepayments: 50000,
  },
  outputs: {
    leveredFcf: 300000,
  },
  prose:
    'With EBITDA of 500000, CapEx of 120000, change in working capital of 30000, and debt repayments of 50000, levered free cash flow is 300000.',
} as const;
