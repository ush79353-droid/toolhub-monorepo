/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '16:10 from 1920 px width',
  inputs: {
    width: 1920,
    unit: 'px' as const,
  },
  outputs: {
    height: 1200,
    ratioLabel: '16:10',
    simplifiedRatioLabel: '8:5',
    decimalRatio: 1.6,
    widthLabel: '1920 px',
    heightLabel: '1200 px',
    primaryLabel: '1920 px × 1200 px (16:10)',
  },
  prose:
    'A 1920 px width at 16:10 yields a 1200 px height (decimal ratio 1.6, simplifies to 8:5).',
} as const;
