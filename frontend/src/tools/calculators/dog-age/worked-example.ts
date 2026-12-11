/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Labrador dog age to human years',
  inputs: {
    breed: 'labrador' as const,
    size: 'medium' as const,
    direction: 'dog_to_human' as const,
    value: 5,
  },
  outputs: {
    dogYears: 5,
    humanYears: 56.751007,
    interpretation:
      '5 dog years ≈ 56.75 human years (Labrador formula).',
  },
  prose:
    'A 5-year-old Labrador is about 56.751007 human years (5 dog years ≈ 56.75 human years using the Labrador formula).',
} as const;
