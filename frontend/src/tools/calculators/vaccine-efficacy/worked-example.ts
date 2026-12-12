/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pfizer efficacy in a 526-person high school',
  inputs: {
    brand: 'pfizer' as const,
    populationPreset: 'high_school' as const,
    populationRaw: '526',
  },
  outputs: {
    efficacyPercent: 92,
    population: 526,
    beforeVaccination: 100,
    afterVaccination: 8,
    peopleSaved: 92,
  },
  prose:
    'In a 526-person high-school scenario with 100 serious complications before vaccination, 92% Pfizer-BioNTech efficacy leaves 8 cases and an estimated 92 people spared.',
} as const;