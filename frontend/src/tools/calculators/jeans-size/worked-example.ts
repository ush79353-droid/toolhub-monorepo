/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Women jeans US preferred region',
  inputs: {
    category: 'women' as const,
    measurementMethod: 'body' as const,
    waistInputCm: 70,
    inseamCm: 81.28,
    hipsCm: null,
    preferredRegion: 'US' as const,
    fit: 'regular' as const,
    rise: 'mid' as const,
  },
  outputs: {
    waistSize: 'W28',
    inseamSize: 'L32',
    combinedSize: 'W28 × L32',
    internationalSize: 'S',
    usSize: '8',
    ukSize: '12',
    euSize: '40',
  },
  prose:
    'A women\'s body waist of 70 cm and inseam of 81.28 cm maps to W28 × L32 (US 8, UK 12, EU 40, international S).',
} as const;
