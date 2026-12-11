/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three US gallons to US quarts',
  inputs: {
    source: 'gallons' as const,
    value: 3,
    gallonUnit: 'usGal' as const,
    quartUnit: 'usQt' as const,
  },
  outputs: {
    gallons: 2.9999999999999996,
    quarts: 11.999999999999998,
    liters: 11.356235351999999,
    explanation: '3 US gal = 12 US qt',
  },
  prose:
    '3 US gallons equal 11.999999999999998 US quarts (11.356235351999999 liters).',
} as const;
