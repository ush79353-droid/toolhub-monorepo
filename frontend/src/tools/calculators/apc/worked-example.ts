/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Standard average propensity to consume',
  inputs: {
    totalConsumption: 8400,
    totalDisposableIncome: 10000,
    currency: 'USD' as const,
  },
  outputs: {
    apcRatio: 0.84,
    apcPercentage: 84,
    impliedSavings: 1600,
    averagePropensityToSave: 0.16,
    consumptionPercentage: 84,
    remainingIncomePercentage: 16,
  },
  prose:
    'With consumption of 8400 and disposable income of 10000, APC is 0.84 (84%), leaving implied savings of 1600 (APS 0.16).',
} as const;
