/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4:3 from 1600 px width',
  inputs: {
    width: 1600,
    unit: 'px' as const,
  },
  outputs: {
    height: 1200,
    ratioLabel: '4:3',
    simplifiedRatioLabel: '4:3',
    decimalRatio: 1.3333333333333333,
    widthLabel: '1600 px',
    heightLabel: '1200 px',
    primaryLabel: '1600 px × 1200 px (4:3)',
  },
  prose:
    'A 1600 px width at 4:3 yields a 1200 px height (decimal ratio 1.3333333333333333).',
} as const;
