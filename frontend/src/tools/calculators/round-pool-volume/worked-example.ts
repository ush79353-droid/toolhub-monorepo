/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '24 ft round above-ground pool at 4 ft depth',
  inputs: {
    poolType: 'aboveGround' as const,
    shape: 'round' as const,
    diameterM: 7.3152,
    depthM: 1.2192,
  },
  outputs: {
    poolType: 'aboveGround' as const,
    shape: 'round' as const,
    volumeL: 51240.9584,
    waterCost: null,
    interpretation: '51241 L (round, aboveGround).',
  },
  prose:
    'A round above-ground pool 7.3152 m (24 ft) across and 1.2192 m (4 ft) deep holds 51,240.9584 L of water.',
} as const;
