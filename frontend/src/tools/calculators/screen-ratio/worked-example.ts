/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1920×1080 pixels (HD 16:9)',
  inputs: {
    presetId: 'hd-16-9' as const,
    selectedRatioLabel: '16:9',
    selectedClassification: 'Widescreen',
    ratioWidth: 16,
    ratioHeight: 9,
    width: 1920,
    height: 1080,
    unit: 'px' as const,
  },
  outputs: {
    presetId: 'hd-16-9' as const,
    selectedRatioLabel: '16:9',
    simplifiedRatioLabel: '16:9',
    decimalRatio: 1.7777777777777777,
    decimalRatioLabel: '1.7778:1',
    width: 1920,
    height: 1080,
    unit: 'px' as const,
    ratioWidth: 16,
    ratioHeight: 9,
    matchesSelected: true,
    closestStandardLabel: '16:9',
    closestExact: true,
    classification: 'Widescreen',
    primaryLabel: '16:9',
    modelNote:
      'Screen aspect ratio = width ÷ height (same unit). Simplified W:H uses GCD (decimals scaled ×1000). Missing side follows the selected preset. Closest standard is labeled separately and never replaces the actual simplified ratio.',
    disclaimer:
      'Educational display helper—not a guarantee of panel native resolution, overscan, or content encoding.',
  },
  prose:
    'A 1920×1080 px display simplifies to a 16:9 aspect ratio (1.7778:1), matching the HD 16:9 widescreen preset.',
} as const;
