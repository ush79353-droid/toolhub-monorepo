/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '300 pixels at 96 PPI',
  inputs: {
    source: 'pixels' as const,
    inches: null,
    pixels: 300,
    ppi: 96,
  },
  outputs: {
    inches: 3.125,
    pixels: 300,
    ppi: 96,
    mm: 79.375,
    cm: 7.9375,
    ft: 0.2604166666666667,
  },
  prose:
    '300 pixels at 96 PPI equals 3.125 inches (79.375 mm, 7.9375 cm, or 0.2604166666666667 ft).',
} as const;
