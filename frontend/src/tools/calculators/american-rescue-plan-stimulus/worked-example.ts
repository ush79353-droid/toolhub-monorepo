/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Single filer full EIP3 at AGI threshold',
  inputs: {
    filed2019Or2020Taxes: true,
    filingStatus: 'single',
    dependents: 0,
    agi: 75000,
  },
  outputs: {
    paymentUsd: 1400,
    baseAmount: 1400,
    dependentAmount: 0,
    phaseoutReduction: 0,
    phaseoutStart: 75000,
    phaseoutEnd: 80000,
    ineligibleNoFiling: false,
  },
  prose:
    'A single filer with no dependents and AGI of $75,000 who filed a 2019 or 2020 return receives the full Third Economic Impact Payment of $1,400 under the American Rescue Plan.',
} as const;
