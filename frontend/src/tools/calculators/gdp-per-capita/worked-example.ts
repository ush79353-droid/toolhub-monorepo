/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GDP per capita from GDP and population',
  inputs: {
    gdp: 2000000000000,
    population: 50000000,
  },
  outputs: {
    gdpPerCapita: 40000,
  },
  prose:
    'A GDP of 2,000,000,000,000 with a population of 50,000,000 yields GDP per capita of 40,000.',
} as const;
