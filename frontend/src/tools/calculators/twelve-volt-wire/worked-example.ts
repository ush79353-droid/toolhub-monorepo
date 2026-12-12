/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 V copper run at 10 A and 3% drop',
  inputs: {
    voltage: 12,
    dropPercent: 3,
    material: 'copper',
    current: 10,
    distance: 5,
    distanceUnit: 'm',
    temperature: 50,
    temperatureUnit: 'C',
  },
  outputs: {
    maxDropVolts: 0.36,
    minimumAreaMm2: 5.353809416666667,
    minimumLoopResistanceOhm: 0.036,
    minimumPowerLossWatts: 3.5999999999999996,
    metricLabel: '6 mm²',
    awg: 9,
    metricDropVolts: 0.3212285650000001,
    metricLoadVolts: 11.678771435,
  },
  prose:
    'For 12 V, 10 A, and a 5 m one-way copper run at 50°C with 3% drop, minimum area is about 5.35 mm² (6 mm² standard) and load voltage at that size is about 11.68 V.',
} as const;