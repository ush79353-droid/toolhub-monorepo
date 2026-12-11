/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer, AGI $80,000, no dependents',
  inputs: {
    age: 40,
    agi: 80000,
    filingStatus: 'single' as const,
    childrenUnder6: 0,
    children6to17: 0,
    dependents: 0,
  },
  outputs: {
    baselineTaxUsd: 10368,
    bidenTaxUsd: 10368,
    baselineTaxableIncome: 67050,
    bidenTaxableIncome: 67050,
    baselineEffectiveRatePct: 12.959999999999999,
  },
  prose:
    'A single filer age 40 with AGI $80,000 and no dependents owes $10,368 under both the baseline and Biden plan brackets (effective rate about 12.96%).',
} as const;
