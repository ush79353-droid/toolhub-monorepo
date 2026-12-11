/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '10-block diameter ring, thickness 1',
  inputs: {
    diameter: 10,
    thickness: 1,
  },
  outputs: {
    width: 10,
    height: 10,
    blockCount: 28,
    summaryText: '10×10 · thickness 1 · 28 blocks',
  },
  prose:
    'A Minecraft circle with diameter 10 and thickness 1 is a 10×10 outline using 28 blocks.',
} as const;
