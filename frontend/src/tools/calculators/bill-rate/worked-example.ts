/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Salary 1,040,000 with capacity 2,080 and multiplier 4',
  inputs: {
    annualSalary: 1040000,
    capacity: 2080,
    multiplier: 4,
  },
  outputs: {
    baseHourlyCost: 500,
    billRate: 2000,
  },
  prose:
    'An annual salary of 1,040,000 with 2,080 capacity hours and a multiplier of 4 gives a base hourly cost of 500 and a bill rate of 2,000.',
} as const;
