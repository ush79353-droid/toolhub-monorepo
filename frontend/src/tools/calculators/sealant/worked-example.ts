/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 m joint with 5% waste',
  inputs: {
    lengthM: 12,
    widthMm: 5,
    depthMm: 10,
    wastePct: 5,
    packageMl: 300,
    pricePerPackagePkr: null,
  },
  outputs: {
    volumeMl: 600,
    actualVolumeMl: 631.5789,
    packages: 3,
    totalCostPkr: null,
    interpretation: '631.6 mL actual · 3 × 300 mL.',
  },
  prose:
    'A 12 m joint that is 5 mm wide and 10 mm deep needs 600 mL of sealant; with 5% waste that is 631.5789 mL, or 3 packages of 300 mL.',
} as const;
