/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '20 defects across 10,000 units with 5 opportunities each',
  inputs: {
    defects: 20,
    units: 10000,
    opportunitiesPerUnit: 5,
  },
  outputs: {
    totalOpportunities: 50000,
    dpo: 0.0004,
    dpmo: 400,
    dpu: 0.002,
    defectPercentage: 0.04,
    defectFreePercentage: 99.96,
    displayDpmo: '400.00',
  },
  prose:
    'With 20 defects in 10,000 units and 5 opportunities per unit (50,000 opportunities), DPMO is 400.00.',
} as const;
