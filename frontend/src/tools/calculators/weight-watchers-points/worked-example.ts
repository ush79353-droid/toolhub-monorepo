/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Published SmartPoints fixture',
  inputs: {
    caloriesText: '150',
    sugarText: '5',
    proteinText: '9',
    saturatedFatText: '1',
  },
  outputs: {
    rawPoints: 4.5680000000000005,
    smartPoints: 5,
  },
  prose:
    'Label values of 150 kcal, 5 g sugar, 9 g protein, and 1 g saturated fat yield raw SmartPoints 4.568, rounding to 5 points.',
} as const;