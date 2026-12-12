/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Women US shoe 8 → sock 8–10',
  inputs: {
    category: 'adult' as const,
    adultGender: 'woman' as const,
    sourceSystem: 'us' as const,
    sourceValue: 8,
  },
  outputs: {
    recommendedSock: '8–10',
    generalSize: 'M',
    footLengthMm: 245,
    usShoe: 8,
    ukShoe: 6,
    euShoe: 38.5,
  },
  prose:
    'An adult woman with US shoe size 8 maps to sock size 8–10 (general M), about 245 mm foot length, with UK 6 and EU 38.5 equivalents.',
} as const;
