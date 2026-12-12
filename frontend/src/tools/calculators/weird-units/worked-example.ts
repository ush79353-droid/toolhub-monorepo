/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 meters in LEGO brick heights',
  inputs: {
    value: 100,
    regularId: 'm' as const,
    weirdId: 'lego-brick-height' as const,
    direction: 'regular-to-weird' as const,
    category: 'length' as const,
  },
  outputs: {
    result: 10416.666666666668,
    formatted: '10,416.6666666667',
  },
  prose:
    '100 m is about 10,416.67 standard LEGO brick heights (9.6 mm each) — shown as 10,416.6666666667 in the converter.',
} as const;