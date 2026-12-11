/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Men suit jacket EU preferred region',
  inputs: {
    category: 'men' as const,
    chestCm: 100,
    heightCm: 178,
    hipsCm: null,
    fitPreference: 'regular' as const,
    jacketStyle: 'suit' as const,
    preferredRegion: 'EU' as const,
  },
  outputs: {
    recommendedSize: '40',
    internationalSize: 'M',
    usSize: '40',
    ukSize: '40',
    euSize: '50',
    primaryDisplay: 'EU 50',
    jacketLength: 'regular',
  },
  prose:
    'A men\'s chest of 100 cm and height of 178 cm maps to EU 50 (US/UK 40, international M) with regular jacket length.',
} as const;
