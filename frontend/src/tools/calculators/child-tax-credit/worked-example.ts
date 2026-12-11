/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer with two qualifying children under phaseout',
  inputs: {
    filingStatus: 'single' as const,
    agi: 180000,
    childAges: [5, 10],
  },
  outputs: {
    eligibleChildren: 2,
    maxCreditBeforePhaseout: 4400,
    phaseoutThreshold: 200000,
    phaseoutReduction: 0,
    estimatedCredit: 4400,
  },
  prose:
    'A single filer with AGI of $180,000 and children ages 5 and 10 has an estimated Child Tax Credit of $4,400 (no phaseout).',
} as const;
