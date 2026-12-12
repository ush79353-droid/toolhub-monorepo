/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Half teaspoon table salt to sodium',
  inputs: {
    source: 'salt' as const,
    saltAmountText: '0.5',
    saltUnit: 'tsp' as const,
    saltType: 'iodized_table_fine' as const,
  },
  outputs: {
    saltGrams: 3,
    saltTeaspoons: 0.5,
    sodiumMg: 1150,
    pureNaClGrams: 2.9232709873858203,
  },
  prose:
    'A half teaspoon (0.5 tsp) of fine iodized table salt is 3 g of salt and provides 1150 mg of sodium (about 2.9233 g pure NaCl).',
} as const;
