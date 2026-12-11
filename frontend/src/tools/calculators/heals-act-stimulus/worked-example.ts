/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer at AGI threshold with full HEALS payment',
  inputs: {
    filed2019Taxes: true,
    filingStatus: 'single' as const,
    dependents: 0,
    agi: 75000,
  },
  outputs: {
    paymentUsd: 1200,
    baseAmount: 1200,
    dependentAmount: 0,
    phaseoutReduction: 0,
    phaseoutThreshold: 75000,
    ineligibleNoFiling: false,
    displayPayment: '1,200',
  },
  prose:
    'A single filer who filed 2019 taxes, has 0 dependents, and AGI of $75,000 receives the full HEALS Act estimate of $1,200.',
} as const;
