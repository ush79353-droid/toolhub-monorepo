/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'RMD at age 72 with Uniform Lifetime Table',
  inputs: {
    age: 72,
    accountBalance: 274000,
    spouseYoungerSoleBeneficiary: false,
  },
  outputs: {
    lifeExpectancyFactor: 27.4,
    rmd: 10000,
    jointLifeUnavailable: false,
  },
  prose:
    'At age 72 with a $274,000 prior-year balance and no younger sole-beneficiary spouse, the Uniform Lifetime factor is 27.4 and the RMD is $10,000.',
} as const;
