/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1200×1000 mm pallet with 150×200×200 mm packages',
  inputs: {
    presetId: 'na-1200-1000' as const,
    palletLengthM: 1.2,
    palletWidthM: 1.0,
    maxLoadHeightM: 1.0,
    sideAM: 0.15,
    sideBM: 0.2,
    sideCM: 0.2,
    weightEnabled: false,
  },
  outputs: {
    maxPackages: 200,
    packagesPerLayer: 40,
    layers: 5,
    geometricPackages: 200,
    packingMethod: 'uniform-grid',
    orientationLabel: '0.1500×0.2000 footprint, 0.2000 high',
    summaryText:
      '200 packages · 40/layer × 5 layers · 0.1500×0.2000 footprint, 0.2000 high',
  },
  prose:
    'A 1200×1000 mm pallet with 1 m max load height fits 200 packages of 150×200×200 mm (40 per layer × 5 layers) in a uniform grid.',
} as const;
