/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Annual salary converted to biweekly pay',
  inputs: {
    sourceField: 'annual' as const,
    sourceAmount: 1040000,
    hoursPerWeek: 40,
    daysPerWeek: 5,
  },
  outputs: {
    biweekly: 40000,
  },
  prose:
    'An annual salary of 1,040,000 divided by 26 biweekly periods equals 40,000 per paycheck.',
} as const;
