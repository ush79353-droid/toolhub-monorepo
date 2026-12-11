/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Overworld 800,70,-400 to Nether',
  inputs: {
    x: 800,
    y: 70,
    z: -400,
    direction: 'overworld-to-nether' as const,
  },
  outputs: {
    destinationX: 100,
    destinationY: 70,
    destinationZ: -50,
    summaryText: 'OW (800, 70, -400) → Nether (100, 70, -50)',
  },
  prose:
    'Overworld coordinates (800, 70, -400) convert to Nether (100, 70, -50) by dividing X and Z by 8.',
} as const;
