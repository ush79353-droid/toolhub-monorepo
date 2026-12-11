/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Career growth with mild inflation',
  inputs: {
    currentSalary: 100000,
    salaryGrowthPercent: 5,
    years: 10,
    inflationPercent: 2,
  },
  outputs: {
    futureSalary: 162889.46267774422,
    realSalary: 133626.093775265,
  },
  prose:
    'A $100,000 salary growing 5% per year for 10 years reaches about $162,889.46 in nominal pay, or about $133,626.09 in today’s purchasing power at 2% inflation.',
} as const;
