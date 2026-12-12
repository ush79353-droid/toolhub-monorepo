/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two US tablespoons of butter to grams',
  inputs: {
    source: 'tablespoons' as const,
    ingredientId: 'butter',
    tablespoons: 2,
    grams: null,
  },
  outputs: {
    ingredientName: 'Butter',
    densityGPerMl: 0.959,
    tablespoons: 2,
    grams: 28.3610148504375,
    gramsPerTbsp: 14.18050742521875,
    explanation:
      '2 US tbsp × 14.78676478125 mL × 0.959 g/mL = 28.36 g',
  },
  prose:
    'Two US tablespoons of butter (density 0.959 g/mL) weigh 28.36 g (about 14.18 g per tablespoon).',
} as const;
