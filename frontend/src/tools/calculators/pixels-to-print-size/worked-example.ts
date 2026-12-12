/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3000×2000 px at 300 PPI',
  inputs: {
    widthPx: 3000,
    heightPx: 2000,
    ppi: 300,
    printUnit: 'in' as const,
    mode: 'pixels-to-print' as const,
  },
  outputs: {
    printWidthIn: 10,
    printHeightIn: 6.66666666667,
    printWidthCm: 25.4,
    printHeightCm: 16.9333333333,
    totalPixels: 6000000,
    megapixels: 6,
    aspectRatioLabel: '3:2',
    qualityBand: 'standard' as const,
  },
  prose:
    'A 3000×2000 px image at 300 PPI prints at 10 × 6.66666666667 in (25.4 × 16.9333333333 cm), 6 MP at 3:2.',
} as const;
