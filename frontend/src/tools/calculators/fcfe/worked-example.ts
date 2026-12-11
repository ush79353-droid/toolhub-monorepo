/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'FCFE from net income',
  inputs: {
    netIncome: 500000,
    depreciationAmortization: 80000,
    capex: 150000,
    workingCapitalInvestment: 40000,
    netBorrowing: 60000,
  },
  outputs: {
    fcfe: 450000,
  },
  prose:
    'With net income 500000, D&A 80000, CapEx 150000, ΔNWC 40000, and net borrowing 60000, FCFE is 450000.',
} as const;
