/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '16:9 Full HD from 1920 px width',
  inputs: {
    width: 1920,
    unit: 'px' as const,
  },
  outputs: {
    height: 1080,
    ratioLabel: '16:9',
    simplifiedRatioLabel: '16:9',
    decimalRatio: 1.7777777777777777,
    widthLabel: '1920 px',
    heightLabel: '1080 px',
    primaryLabel: '1920 px × 1080 px (16:9)',
  },
  prose:
    'A 1920 px width at 16:9 yields a 1080 px height (Full HD; decimal ratio 1.7777777777777777).',
} as const;
