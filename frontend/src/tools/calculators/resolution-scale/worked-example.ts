/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '150% upscale of 1920×1080',
  inputs: {
    w1: 1920,
    h1: 1080,
    w2Exact: 2880,
    h2Exact: 1620,
    method: 'percentage' as const,
  },
  outputs: {
    scaledWidth: 2880,
    scaledHeight: 1620,
    horizontalFactor: 1.5,
    verticalFactor: 1.5,
    horizontalPercent: 150,
    verticalPercent: 150,
    overallFactor: 1.5,
    originalAspectLabel: '16:9',
    scaledAspectLabel: '16:9',
    aspectPreserved: true,
    originalPixels: 2073600,
    scaledPixels: 4665600,
    pixelPercentChange: 125,
    areaRatio: 2.25,
    direction: 'upscaled',
    uniformity: 'uniform',
  },
  prose:
    'Scaling 1920×1080 by 150% yields 2880×1620 (16:9 preserved), a 2.25× pixel area increase.',
} as const;
