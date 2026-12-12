/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Steady payback on 100000 investment',
  inputs: {
    initialInvestment: 100000,
    annualCashFlow: 25000,
  },
  outputs: {
    steadyPaybackYears: 4,
    displayYears: '4',
    displayMonths: '48',
  },
  prose:
    'An initial investment of 100000 with a steady annual cash flow of 25000 pays back in 4 years (48 months).',
} as const;
