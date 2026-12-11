/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'City of 1,000,000 with illustrative dating filters',
  inputs: {
    population: 1000000,
    ageFraction: 0.2,
    genderFraction: 0.5,
    availabilityFraction: 0.3,
    mutualInterestFraction: 0.2,
    lifestyleFraction: 0.5,
    valuesFraction: 0.4,
    additionalFraction: 0.5,
  },
  outputs: {
    estimatedPartners: 600,
    compatiblePctOfPopulation: 0.06,
  },
  prose:
    'In a population of 1,000,000 with age 20%, gender 50%, availability 30%, mutual interest 20%, lifestyle 50%, values 40%, and other 50%, the model estimates 600 potential partners (0.06% of the population).',
} as const;
