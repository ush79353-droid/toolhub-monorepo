/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult male adequate intake',
  inputs: {
    mode: 'adult' as const,
    sex: 'male' as const,
    ageText: '',
    ageUnit: 'years' as const,
  },
  outputs: {
    totalLiters: 3.7,
    beverageLiters: 3,
    beverageCups: 13,
    formattedTotal: '3.7',
    formattedBeverages: '3',
  },
  prose:
    'The IOM adequate intake for an adult male is 3.7 L total water per day, including about 3 L from beverages (~13 cups).',
} as const;