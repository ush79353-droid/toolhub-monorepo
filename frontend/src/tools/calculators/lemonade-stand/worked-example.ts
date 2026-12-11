/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10 servings at 8 each with cups and ingredients',
  inputs: {
    servings: 10,
    costPerCup: 2,
    buyCupsBulk: false,
    bulkCupsCost: Number.NaN,
    ingredientsMode: 'known' as const,
    ingredientsCost: 30,
    lemonCost: 0,
    sugarCost: 0,
    waterCost: 0,
    otherCost: 0,
    advertisingCost: 0,
    sellingPrice: 8,
  },
  outputs: {
    cupsCost: 20,
    ingredientsCost: 30,
    totalCost: 50,
    costPerServing: 5,
    totalProfit: 30,
  },
  prose:
    'For 10 servings with cups at 2 each and ingredients costing 30, total cost is 50 (5 per serving); selling at 8 yields a total profit of 30.',
} as const;
