/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US label net carbs with approved polyols',
  inputs: {
    usaCanada: 'yes' as const,
    totalCarbsText: '24',
    fiberText: '9',
    sugarAlcoholText: '8',
    approvedPolyolsOnly: 'yes' as const,
    servingsText: '2',
  },
  outputs: {
    netCarbsG: 7,
    totalNetCarbsG: 14,
    caloriesFromNetCarbsKcal: 56,
  },
  prose:
    'On a US/Canada label with 24 g total carbs, 9 g fiber, and 8 g approved sugar alcohols, net carbs are 7 g per serving; two servings are 14 g net (56 kcal).',
} as const;
