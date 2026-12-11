/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer at phase-out threshold',
  inputs: {
    filingStatus: 'single' as const,
    dependents: 0,
    agi: 75000,
  },
  outputs: {
    paymentUsd: 1200,
    baseAmount: 1200,
    dependentAmount: 0,
    eligibleDependents: 0,
    phaseoutReduction: 0,
    phaseoutThreshold: 75000,
  },
  prose:
    'A single filer with no dependents and AGI of $75,000 receives the full HEROES Act rebate of $1,200.',
} as const;
