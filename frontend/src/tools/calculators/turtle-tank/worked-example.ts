/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 in red-eared slider shell length',
  inputs: {
    speciesId: 'red-eared-slider',
    lengthCm: '30.48',
  },
  outputs: {
    tankGallons: 120,
    tankLiters: 454.25,
    lengthIn: 12,
    maxLengthCm: 30.48,
  },
  prose:
    'A 30.48 cm (12 in) red-eared slider calls for about 120 gal (454.25 L) of tank volume.',
} as const;