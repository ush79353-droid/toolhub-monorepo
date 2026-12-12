/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '140000 net income vs 10% of 800000 equity',
  inputs: {
    netOperatingIncome: 140000,
    equityCapital: 800000,
    costOfEquityPercent: 10,
  },
  outputs: {
    equityCharge: 80000,
    residualIncome: 60000,
    interpretation:
      'Positive residual income: the company earned more than the required return on its equity capital for the selected period. This does not guarantee long-term valuation or performance.',
  },
  prose:
    'With net operating income of 140000, equity capital of 800000, and a 10% cost of equity, the equity charge is 80000 and residual income is 60000.',
} as const;
