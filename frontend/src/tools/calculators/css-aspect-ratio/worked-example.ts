/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Simplify 1920×1080 to 16:9',
  inputs: {
    width: 1920,
    height: 1080,
  },
  outputs: {
    simplifiedRatio: '16:9',
  },
  prose:
    'A frame of 1920×1080 pixels simplifies to the aspect ratio 16:9.',
} as const;
