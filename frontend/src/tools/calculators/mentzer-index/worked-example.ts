/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'MCV 72 fL with RBC 6 million/mm³',
  inputs: {
    mcvFlText: '72',
    rbcText: '6',
    rbcUnit: 'million_per_mm3' as const,
  },
  outputs: {
    index: 12,
    formattedIndex: '12',
    band: 'thalassemia_trait_favored' as const,
  },
  prose:
    'An MCV of 72 fL divided by an RBC of 6 million/mm³ gives a Mentzer index of 12, which teaching sources say favors β-thalassemia trait over iron deficiency.',
} as const;
