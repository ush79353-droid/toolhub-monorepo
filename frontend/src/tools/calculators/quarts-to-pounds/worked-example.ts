/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 US liquid quart of water to pounds',
  inputs: {
    source: 'volume' as const,
    ingredientId: 'water',
    quartStandard: 'usLiquid' as const,
    densityValue: 1,
    densityUnit: 'kgPerL' as const,
    volume: 1,
    volumeUnit: 'usLiquidQt' as const,
    mass: null,
    massUnit: 'lb' as const,
  },
  outputs: {
    volumeMl: 946.352946,
    massG: 946.352946,
    mass: 2.0863511130048327,
    massUnit: 'lb',
  },
  prose:
    '1 US liquid quart of water (density 1 kg/L) weighs about 2.0863511130048327 lb (946.352946 g).',
} as const;
