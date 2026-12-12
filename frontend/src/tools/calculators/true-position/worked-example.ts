/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'RFS true position with 0.1 and 0.2 mm offsets',
  inputs: {
    positionToleranceMm: 0.5,
    materialCondition: 'RFS' as const,
    featureType: 'bore' as const,
    featureDiameterMm: null,
    tolPlusMm: 0,
    tolMinusMm: 0,
    trueBMm: 10,
    trueCMm: 20,
    measuredBMm: 10.1,
    measuredCMm: 20.2,
    measuredFeatureMm: null,
  },
  outputs: {
    offsetBMm: 0.1,
    offsetCMm: 0.2,
    positionVariationMm: 0.447214,
    drawingToleranceMm: 0.5,
    mmcSizeMm: null,
    lmcSizeMm: null,
    bonusToleranceMm: 0,
    totalToleranceMm: 0.5,
    toleranceExcessMm: -0.052786,
    passes: true,
    interpretation: 'PV 0.4472 mm ≤ TT 0.5 mm — within tolerance.',
  },
  prose:
    'With true position 10×20 mm, measured 10.1×20.2 mm, and 0.5 mm RFS tolerance, PV is 0.447214 mm and the feature passes.',
} as const;
