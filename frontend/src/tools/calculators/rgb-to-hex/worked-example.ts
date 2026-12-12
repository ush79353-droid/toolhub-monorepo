/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Pure red RGB to hex',
  inputs: {
    red: 255,
    green: 0,
    blue: 0,
  },
  outputs: {
    hex: '#FF0000',
  },
  prose:
    'RGB (255, 0, 0) converts to hex #FF0000.',
} as const;
