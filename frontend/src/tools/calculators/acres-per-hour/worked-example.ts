/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1 m width at 1 m/s with 10% overlap',
  inputs: {
    width: 100,
    widthUnit: 'cm' as const,
    speed: 3.6,
    speedUnit: 'km/h' as const,
    overlapFraction: 0.1,
    areaRateUnit: 'ha/hr' as const,
    plotAreaUnit: 'ha' as const,
    timeUnit: 'hr' as const,
  },
  outputs: {
    areaPerSecondM2: 0.9,
    areaRateDisplay: 0.324,
    areaRateUnit: 'ha/hr' as const,
    interpretation: 'About 0.324 ha/hr at 10% overlap.',
  },
  prose:
    'A 100 cm implement at 3.6 km/h with 10% overlap covers about 0.324 ha/hr.',
} as const;
