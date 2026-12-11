/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Inside-mount roller blind from three width/height measurements',
  inputs: {
    mountType: 'inside' as const,
    unit: 'in' as const,
    blindType: 'roller' as const,
    sizingMethod: 'custom' as const,
    topWidthIn: 35.25,
    middleWidthIn: 35,
    bottomWidthIn: 34.875,
    leftHeightIn: 60,
    centerHeightIn: 60.25,
    rightHeightIn: 59.875,
    openingWidthIn: 0,
    openingHeightIn: 0,
    overlapLeftIn: 0,
    overlapRightIn: 0,
    overlapTopIn: 0,
    overlapBottomIn: 0,
    deductionMode: 'manufacturer' as const,
    manualDeductionIn: null,
    recessDepthIn: null,
    requiredRecessDepthIn: null,
    diagonal1In: null,
    diagonal2In: null,
    manufacturerToleranceIn: null,
  },
  outputs: {
    measuredWidthIn: 34.875,
    measuredHeightIn: 60.25,
    averageWidthIn: 35.041666666666664,
    averageHeightIn: 60.041666666666664,
    widthVariationIn: 0.375,
    heightVariationIn: 0.375,
    orderingWidthIn: 34.875,
    orderingHeightIn: 60.25,
    manufacturedWidthIn: null,
  },
  prose:
    'For an inside-mount roller blind with widths 35.25 / 35 / 34.875 in and heights 60 / 60.25 / 59.875 in, order 34.875 in wide by 60.25 in high (manufacturer deduction mode).',
} as const;
