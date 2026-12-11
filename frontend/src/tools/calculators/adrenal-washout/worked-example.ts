/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adenoma-suggestive washout triad',
  inputs: {
    preContrastHuText: '30',
    enhancedHuText: '70',
    delayedHuText: '29',
  },
  outputs: {
    absoluteWashoutPercent: 102.5,
    relativeWashoutPercent: 58.57142857142858,
    formattedAbsolute: '102.5',
    formattedRelative: '58.6',
    absoluteSuggestsAdenoma: true,
    relativeSuggestsAdenoma: true,
  },
  prose:
    'With pre-contrast 30 HU, enhanced 70 HU, and delayed 29 HU, absolute washout is 102.5% and relative washout is 58.6%, both above adenoma thresholds.',
} as const;
