/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer at phaseout threshold',
  inputs: {
    filed2019Taxes: true,
    filingStatus: 'single' as const,
    kids: 0,
    agi: 75000,
  },
  outputs: {
    paymentUsd: 600,
    baseAmount: 600,
    childAmount: 0,
    phaseoutReduction: 0,
    phaseoutThreshold: 75000,
    ineligibleNoFiling: false,
  },
  prose:
    'A single filer who filed 2019 taxes with AGI of $75,000 and no qualifying children receives the full $600 second stimulus payment.',
} as const;
