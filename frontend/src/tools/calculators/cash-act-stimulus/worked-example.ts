/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer at phase-out threshold',
  inputs: {
    filed2019Taxes: true,
    filingStatus: 'single' as const,
    dependents: 0,
    dependentsUnder17: null,
    agi: 75000,
  },
  outputs: {
    paymentUsd: 2000,
    baseAmount: 2000,
    dependentAmount: 0,
    phaseoutReduction: 0,
    phaseoutThreshold: 75000,
    enactedPaymentUsd: 0,
    additionalUsd: 0,
    ineligibleNoFiling: false,
    hasAdditionalComparison: false,
  },
  prose:
    'A single filer with AGI of $75,000 and no dependents qualifies for a full CASH Act payment of $2,000.',
} as const;
