/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'LFPR with 5.5M employed and 0.7M unemployed',
  inputs: {
    employedPopulation: 5500000,
    unemployedPopulation: 700000,
    workingAgePopulation: 7200000,
  },
  outputs: {
    laborForce: 6200000,
    unemploymentRate: 11.29032258064516,
    laborForceParticipationRate: 86.11111111111111,
    notInLaborForce: 1000000,
    employmentPopulationRatio: 76.38888888888889,
  },
  prose:
    'With 5,500,000 employed and 700,000 unemployed in a working-age population of 7,200,000, the labor force is 6,200,000 and the labor force participation rate is 86.11111111111111%.',
} as const;
