/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '175 cm average collar four-in-hand',
  inputs: {
    heightMm: 1750,
    collarSize: 'average' as const,
    customNeckMm: null,
    knot: 'four-in-hand' as const,
    tipPosition: 'middle-buckle' as const,
    tipOffsetMm: 0,
    showAdvanced: false,
    collarToWaistMm: null,
    fabricThickness: 'medium' as const,
    tieWidthMm: null,
  },
  outputs: {
    estimateMethod: 'quick' as const,
    category: 'standard' as const,
    recommendedMinMm: 1450,
    recommendedMaxMm: 1500,
    neckMm: 395,
    knotAllowanceMm: 0,
    standardCompatible: true,
    explanation:
      'Quick estimate: Standard tie (~145–150 cm; ~57–59 in). Knot: Four-in-Hand; tip: Middle of belt buckle.',
  },
  prose:
    'At 175 cm with an average collar and a Four-in-Hand knot, the quick estimate recommends a standard tie (1,450–1,500 mm).',
} as const;
