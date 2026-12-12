/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'UK men’s size 8.5 to US and EU',
  inputs: {
    category: 'adult',
    sourceSystem: 'uk',
    sourceValue: '8.5',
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
    'UK/AU men’s 8.5 maps to about 270 mm foot length, US men 9, US women 10.5, EU 42, and JP/CM 27.',
} as const;