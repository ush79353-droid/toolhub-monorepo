/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'US men’s 9 to UK on Omega chart',
  inputs: {
    category: 'adult' as const,
    sourceSystem: 'us-men' as const,
    sourceValue: '9',
  },
  outputs: {
    footLengthMm: 270,
    usMen: 9,
    usWomen: 10.5,
    uk: 8.5,
  },
  prose:
    'US men’s shoe size 9 corresponds to UK 8.5, US women’s 10.5, and about 270 mm foot length on the Omega chart.',
} as const;