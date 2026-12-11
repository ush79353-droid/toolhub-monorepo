/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Two Eye of Ender throws meet at ~50, 50',
  inputs: {
    obs1: { x: 0, z: 0, angleDeg: 45 },
    obs2: { x: 100, z: 0, angleDeg: 135 },
    mode: 'two-ray' as const,
  },
  outputs: {
    estimatedX: 50.00000000000001,
    estimatedZ: 50,
    blockX: 50,
    blockZ: 50,
    distanceFromObs1: 70.71067811865476,
    bearingFromObs1Deg: 45,
    summaryText:
      'Estimated stronghold ≈ X 50.0, Z 50.0 (70.7 blocks from first throw)',
  },
  prose:
    'Throws from (0, 0) at 45° and (100, 0) at 135° intersect near X 50.0, Z 50.0 — about 70.7 blocks from the first throw.',
} as const;
