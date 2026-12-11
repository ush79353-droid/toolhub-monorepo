/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lifetime earnings from age 25 to 65 at 5% growth',
  inputs: {
    currentAge: 25,
    retirementAge: 65,
    currentSalary: 100000,
    annualSalaryIncreasePercent: 5,
    currency: 'USD' as const,
  },
  outputs: {
    workingYearsLeft: 40,
    finalYearSalary: 670475.1154404436,
    lifetimeEarnings: 12079977.424249316,
  },
  prose:
    'Starting at age 25 with a salary of 100000 growing 5% annually until age 65 (40 working years), lifetime earnings total 12079977.424249316 and final-year salary is 670475.1154404436.',
} as const;
