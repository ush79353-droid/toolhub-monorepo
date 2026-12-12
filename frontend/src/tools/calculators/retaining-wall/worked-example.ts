/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '3 m × 9 m wall, 25×38 cm blocks, no cap',
  inputs: {
    includeCap: false,
    wallHeightM: 3,
    wallLengthM: 9,
    blockHeightM: 0.25,
    blockLengthM: 0.38,
    backfillThicknessM: 0.3,
    backfillLengthM: 9,
    backfillHeightM: 3,
    wallBlockPricePkr: 5,
    capBlockPricePkr: 0,
    gravelPricePerKgPkr: 0,
  },
  outputs: {
    rows: 12,
    columns: 24,
    wallBlocks: 288,
    capBlocks: 0,
    backfillVolumeM3: 8.1,
    backfillWeightKg: 10902.6,
    wallBlocksCostPkr: 1440,
    capBlocksCostPkr: 0,
    gravelCostPkr: 0,
    totalCostPkr: 1440,
  },
  prose:
    'A 3 m × 9 m wall with 25×38 cm blocks and no cap needs 288 wall blocks (12×24), 8.1 m³ backfill (10902.6 kg), totaling 1440 PKR at 5 PKR per block.',
} as const;
