/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Operating cash flow over total debt',
  inputs: {
    operatingCashFlow: 50000,
    totalDebt: 200000,
  },
  outputs: {
    cashFlowToDebtPercent: 25,
    display: '25',
  },
  prose:
    'With $50,000 operating cash flow and $200,000 total debt, the cash flow to debt ratio is 25%.',
} as const;
