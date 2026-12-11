/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Full HD 1920×1080 aspect ratio',
  inputs: {
    width: 1920,
    height: 1080,
  },
  outputs: {
    arWidth: 16,
    arHeight: 9,
    ratioLabel: '16:9',
    decimal: 1.77777777778,
    orientation: 'landscape',
  },
  prose:
    'A 1920 × 1080 pixel frame simplifies to a 16:9 aspect ratio (decimal 1.77777777778) in landscape orientation.',
} as const;
