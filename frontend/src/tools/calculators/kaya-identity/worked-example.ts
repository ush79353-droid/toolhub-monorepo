/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Global Kaya identity default factors',
  inputs: {
    population: '7270000000',
    gdpPerCapita: '10925',
    energyIntensity: '1.43',
    carbonFootprint: '0.001421',
  },
  outputs: {
    impactCo2: 161393474743,
    interpretation:
      'Kaya impact ≈ 161,393,474,743 CO₂ units (P×GDP/capita×E/GDP×CO₂/E).',
  },
  prose:
    'With population 7,270,000,000, GDP per capita 10,925, energy intensity 1.43, and carbon footprint 0.001421, the Kaya identity impact is 161,393,474,743 CO₂ units.',
} as const;
