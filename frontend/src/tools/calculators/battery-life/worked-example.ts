/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5000 mAh at 500 mA with 20% safety',
  inputs: {
    capacityMah: 5000,
    dischargeSafetyFraction: 0.2,
    averageCurrentMa: 500,
  },
  outputs: {
    usableCapacityMah: 4000,
    lifeHours: 8,
    display: '8 hours',
  },
  prose:
    'A 5000 mAh battery with a 20% discharge safety margin and a 500 mA load lasts 8 hours.',
} as const;
