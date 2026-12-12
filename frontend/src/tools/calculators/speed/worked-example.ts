/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 km in 2 hours',
  inputs: {
    calculationMode: 'speed' as const,
    distance: '100',
    distanceUnit: 'km' as const,
    time: '2',
    timeUnit: 'h' as const,
    speed: '',
    speedUnit: 'km/h' as const,
    showCompare: false,
    showAverage: false,
    segments: [] as const,
  },
  parsed: {
    distance: 100,
    time: 2,
    speed: null,
  },
  outputs: {
    distanceMeters: 100000,
    timeSeconds: 7200,
    speedMps: 13.88888888888889,
    distanceValue: 100,
    timeValue: 2,
    speedValue: 50,
    distanceDisplay: '100 km',
    timeDisplay: '2 h',
    speedDisplay: '50 km/h',
    formulaSteps: ['Speed = Distance / Time = 100 km / 2 h = 50 km/h'],
  },
  prose:
    'Traveling 100 km in 2 hours is an average speed of 50 km/h.',
} as const;
