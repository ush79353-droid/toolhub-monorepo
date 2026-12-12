/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '150k employed and 10k unemployed',
  inputs: {
    employed: '150',
    employedUnit: 'thousand' as const,
    unemployed: '10',
    unemployedUnit: 'thousand' as const,
    laborForce: '160',
    laborForceUnit: 'thousand' as const,
    workingAge: '250',
    workingAgeUnit: 'thousand' as const,
    driver: 'employed' as const,
  },
  outputs: {
    employedPeople: 150_000,
    unemployedPeople: 10_000,
    laborForcePeople: 160_000,
    unemploymentRatePercent: 6.25,
    formattedUnemploymentRate: '6.25',
    participationRatePercent: 64,
    formattedParticipationRate: '64',
  },
  prose:
    'With 150 thousand employed and 10 thousand unemployed (labor force 160 thousand), the unemployment rate is 6.25% and participation among 250 thousand working-age people is 64%.',
} as const;