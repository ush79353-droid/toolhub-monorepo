/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3000×2000 px over 10×6.6667 in',
  inputs: {
    widthPx: 3000,
    heightPx: 2000,
    widthIn: 10,
    heightIn: 6.66666666667,
    mode: 'ppi-from-dims' as const,
  },
  outputs: {
    ppiX: 300,
    ppiY: 300,
    effectivePpi: 300,
    axesMatch: true,
    totalPixels: 6000000,
    megapixels: 6,
    aspectRatioLabel: '3:2',
    pixelsPerCm: 118.11023622,
    densityBand: 'print-standard' as const,
  },
  prose:
    'A 3000×2000 px image over 10×6.6667 in has an effective PPI of 300 (3:2, 6 MP).',
} as const;
