/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Reference snack SmartPoints',
  inputs: {
    caloriesText: '250',
    sugarText: '10',
    proteinText: '8',
    saturatedFatText: '5',
  },
  outputs: {
    rawPoints: 9.416,
    smartPoints: 9,
  },
  prose:
    'One serving with 250 kcal, 10 g sugar, 8 g protein, and 5 g saturated fat scores 9 historical SmartPoints (raw 9.416 before rounding).',
} as const;