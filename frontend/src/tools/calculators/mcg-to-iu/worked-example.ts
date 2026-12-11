/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '25 mcg vitamin D to IU',
  inputs: {
    substance: 'vitaminD' as const,
    source: 'mass' as const,
    massMcg: 25,
    iu: null,
    massUnit: 'mcg' as const,
  },
  outputs: {
    substance: 'vitaminD',
    source: 'mass',
    massMcg: 25,
    iu: 1000,
    mcgPerIu: 0.025,
    substanceLabel: 'Vitamin D (D₂ or D₃)',
  },
  prose:
    '25 mcg of vitamin D (D₂ or D₃) converts to 1000 IU using 0.025 mcg per IU.',
} as const;
