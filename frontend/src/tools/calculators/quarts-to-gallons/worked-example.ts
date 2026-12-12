/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4 US quarts to gallons',
  inputs: {
    source: 'quarts' as const,
    value: 4,
    gallonUnit: 'usGal' as const,
    quartUnit: 'usQt' as const,
  },
  outputs: {
    quarts: 4,
    gallons: 1,
    liters: 3.785411784,
    usCup: 16,
    usPt: 8,
    usFlOz: 128,
    explanation: '4 US qt = 1 US gal',
  },
  prose:
    '4 US liquid quarts equal 1 US gallon (3.785411784 L, or 16 cups / 8 pints / 128 fl oz).',
} as const;
