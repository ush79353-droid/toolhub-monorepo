/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US men’s 9 across adult size systems',
  inputs: {
    category: 'adult' as const,
    sourceSystem: 'us-men' as const,
    sourceValue: 9,
  },
  outputs: {
    footLengthMm: 270,
    usMen: 9,
    usWomen: 10.5,
    uk: 8.5,
    eu: 42,
    jpCm: 27,
  },
  prose:
    'A US men’s size 9 maps to about UK 8.5, EU 42, JP 27 cm, US women’s 10.5, and a 270 mm foot length.',
} as const;
