/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Classic salt dough from 200 g flour',
  inputs: {
    recipeId: 'classic',
    editedAmount: 200,
    lastEdited: 'flour',
    flourUnit: 'g',
    saltUnit: 'g',
    waterUnit: 'ml',
  },
  outputs: {
    flour: 200,
    salt: 200,
    water: 125,
    flourDisplay: '200',
    saltDisplay: '200',
    waterDisplay: '125',
  },
  prose:
    'Classic salt dough scaled from 200 g flour uses 200 g salt and 125 ml water.',
} as const;
