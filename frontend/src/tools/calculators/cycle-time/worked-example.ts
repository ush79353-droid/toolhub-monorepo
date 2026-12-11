/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Cycle time from net minutes and units',
  inputs: {
    netTimeMinutes: 480,
    units: 120,
  },
  outputs: {
    cycleTimeMinutes: 4,
  },
  prose:
    'With 480 net production minutes and 120 units completed, cycle time is 4 minutes per unit.',
} as const;
