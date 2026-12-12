/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mixed tree, 10 cm circumference, 1 year',
  inputs: {
    treeType: 1,
    circumferenceCm: 10,
    treeNumber: 1,
    timeYears: 1,
  },
  outputs: {
    diameterCm: 3.18,
    carbonKg: 1.96,
    oxygenKg: 5.23,
    waterL: 450,
    airConditionerHours: 20,
    moneyUsd: 23.56,
    planeDistanceKm: 21.78,
    peopleDailyOxygen: 6.22,
    interpretation:
      'About 1.96 kg carbon stored/sequestered equivalent over the period (Omni model).',
  },
  prose:
    'One mixed tree with 10 cm circumference over 1 year stores about 1.96 kg carbon, produces about 5.23 kg oxygen, intercepts 450 L of water, and is valued near $23.56 in this model.',
} as const;
