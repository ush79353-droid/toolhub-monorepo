/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Salary vs 5% inflation',
  inputs: {
    referenceSalary: 100000,
    inflationPercent: 5,
    currentSalary: 110000,
  },
  outputs: {
    adjustedSalary: 105000,
    gainLoss: 5000,
  },
  prose:
    'A $100,000 reference salary adjusted for 5% inflation is $105,000; at a current salary of $110,000 the purchasing-power gain is $5,000.',
} as const;
