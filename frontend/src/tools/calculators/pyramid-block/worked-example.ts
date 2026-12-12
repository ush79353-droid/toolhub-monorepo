/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '9×9 base pyramid, 5 tiers, tier 3',
  inputs: {
    baseSide: 9,
    height: 5,
    nthTier: 3,
    inventory: null,
  },
  outputs: {
    totalBlocks: 165,
    nthSide: 5,
    nthBlocks: 25,
    summaryText: '9×9 base · 5 tiers · 165 blocks · tier 3: 5²=25',
  },
  prose:
    'A 9×9 base with 5 tiers uses 165 blocks; tier 3 is a 5×5 layer of 25 blocks.',
} as const;
