/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 US liquid pint of water to pounds',
  inputs: {
    source: 'volume' as const,
    ingredientId: 'water',
    pintStandard: 'usLiquid' as const,
    densityValue: 1,
    densityUnit: 'gPerMl' as const,
    volume: 1,
    volumeUnit: 'usLiquidPt' as const,
    mass: null,
    massUnit: 'lb' as const,
  },
  outputs: {
    mass: 1.0431755565024163,
    massUnit: 'lb' as const,
    volume: 1,
    volumeUnit: 'usLiquidPt' as const,
    massG: 473.176473,
    volumeMl: 473.176473,
    densityGPerMl: 1,
    ingredientName: 'Water',
  },
  prose:
    '1 US liquid pint of water at 1 g/mL density weighs 1.0431755565024163 lb (473.176473 g).',
} as const;
