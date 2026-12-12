/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer at $40k income cap',
  inputs: {
    filingStatus: 'single' as const,
    dependents: 0,
    incomeAgi: 40_000,
  },
  outputs: {
    paymentUsd: 1200,
    incomeCapUsd: 40000,
    eligibleDependents: 0,
    basePaymentUsd: 1200,
    dependentPaymentUsd: 0,
    isEligible: true,
  },
  prose:
    'A single filer with AGI of $40,000 and no dependents is at the hard $40k cap and receives the full modeled HEROES payment of $1,200.',
} as const;
