/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'HEX to RGB for pure red',
  inputs: {
    hex: '#FF0000',
  },
  outputs: {
    r: 255,
    g: 0,
    b: 0,
  },
  prose:
    'The hex color #FF0000 converts to RGB (255, 0, 0).',
} as const;
