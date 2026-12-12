/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cut PET bottles from 7/week to zero',
  inputs: {
    petBottles: { enabled: true, current: '7', goal: '0' },
  },
  outputs: {
    beforeKgPerYear: 13.149,
    afterKgPerYear: 0,
    savedKgPerYear: 13.149,
    savedLifetimeKg: 986.175,
  },
  prose:
    'Reducing PET bottles from 7 per week to zero saves about 13.149 kg of plastic per year (986.175 kg over 75 years).',
} as const;
