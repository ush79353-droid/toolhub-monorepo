/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'After-tax cost of debt from pretax yield and tax rate',
  inputs: {
    costOfDebtPercent: 5,
    taxRatePercent: 20,
  },
  outputs: {
    afterTaxCostOfDebtPercent: 4,
    display: '4',
  },
  prose:
    'A 5% pretax cost of debt at a 20% tax rate has an after-tax cost of debt of 4%.',
} as const;
