/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'PPP salary adjustment 50,000 at PPP 1→2',
  inputs: {
    salary: 50000,
    sourcePPP: 1,
    targetPPP: 2,
  },
  outputs: {
    pppAdjustedSalary: 100000,
  },
  prose:
    'A salary of 50,000 with source PPP 1 and target PPP 2 adjusts to a PPP salary of 100,000.',
} as const;
