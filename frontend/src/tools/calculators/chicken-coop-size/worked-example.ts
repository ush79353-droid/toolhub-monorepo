/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Coop floor for run-day flock',
  inputs: {
    dayLocation: 'run' as const,
    regularCount: 10,
    bantamCount: 12,
    areaUnit: 'ft2' as const,
  },
  outputs: {
    areaFt2: 64,
    areaM2: 5.946,
    displayArea: 64,
    areaUnit: 'ft2' as const,
    regularRateFt2: 4,
    bantamRateFt2: 2,
  },
  prose:
    'For 10 regular and 12 bantam chickens that spend the day in a run, the minimum coop floor is 64 ft² (5.946 m²).',
} as const;
