/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1920×1080 at 16:9',
  inputs: {
    presetId: '16-9' as const,
    ratioWidth: 16,
    ratioHeight: 9,
    width: 1920,
    height: 1080,
    lastEdited: 'width' as const,
  },
  outputs: {
    widthPx: 1920,
    heightPx: 1080,
    simplifiedRatioLabel: '16:9',
    decimalRatio: 1.7777777777777777,
    matchesSelected: true,
    wasRounded: false,
    primaryLabel: '16:9',
  },
  prose:
    'A 1920-pixel width at a 16:9 frame ratio yields height 1080 px, simplifying to 16:9 (decimal 1.7777777777777777).',
} as const;
