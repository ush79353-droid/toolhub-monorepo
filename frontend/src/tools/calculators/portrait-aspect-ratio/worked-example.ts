/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '9:16 portrait from width 1080 px',
  inputs: {
    presetId: '9-16' as const,
    ratioWidth: 9,
    ratioHeight: 16,
    width: 1080,
    height: 1,
    unit: 'px' as const,
    lastEdited: 'width' as const,
  },
  outputs: {
    width: 1080,
    height: 1920,
    ratioLabel: '9:16',
    simplifiedRatioLabel: '9:16',
    decimalRatio: 0.5625,
    primaryLabel: '1080 × 1920 px (9:16)',
  },
  prose:
    'At a 9:16 aspect ratio, a width of 1080 px yields a height of 1920 px (1080 × 1920 px).',
} as const;
