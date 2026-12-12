/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Vitamin A RDA for a 25-year-old man',
  inputs: {
    ageText: '25',
    ageUnit: 'years' as const,
    sex: 'male' as const,
    vitaminId: 'vit_a' as const,
  },
  outputs: {
    vitaminId: 'vit_a',
    vitaminLabel: 'Vitamin A',
    vitaminShortLabel: 'A',
    populationLabel: 'males 19–50 y',
    recommendationKind: 'rda' as const,
    recommendationAmount: 900,
    recommendationDisplay: '900',
    unit: 'mcg',
    ulAmount: 3000,
    ulDisplay: '3,000',
    statusHeadline: 'Vitamin A RDA',
  },
  prose:
    'A 25-year-old male needs 900 mcg/day vitamin A (RDA); the tolerable upper intake level is 3,000 mcg.',
} as const;