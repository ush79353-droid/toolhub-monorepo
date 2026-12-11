/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10×50 ft wall with 16×8 in blocks',
  inputs: {
    wallAreaM2: 46.45152,
    blockHeightM: 0.2032,
    blockWidthM: 0.4064,
    pricePerBlockPkr: 1.5,
  },
  outputs: {
    wallAreaM2: 46.45152,
    blockAreaM2: 0.08258,
    blocksNeeded: 563,
    mortarBags: 17,
    totalCostPkr: 844.5,
    interpretation: '563 blocks · ~17 mortar bags · 844.5 PKR.',
  },
  prose:
    'A 10×50 ft wall (46.45152 m²) with 16×8 in blocks needs 563 blocks and about 17 mortar bags, totaling 844.5 PKR at 1.5 PKR per block.',
} as const;
