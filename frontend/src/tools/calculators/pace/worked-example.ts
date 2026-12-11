/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 km in 25:00 predicts 10 km',
  inputs: {
    prevPreset: '5k' as const,
    prevDistance: '5',
    prevHours: '0',
    prevMinutes: '25',
    prevSeconds: '0',
    paceMinutes: '5',
    paceSeconds: '0',
    speed: '12',
    prevDriver: 'distanceTime' as const,
    distanceUnit: 'km' as const,
    nextPreset: '10k' as const,
    nextDistance: '10',
    sex: 'male' as const,
    comparisonView: 'chart' as const,
    comparisonMetric: 'pace' as const,
  },
  outputs: {
    paceSecPerKm: 300,
    speedKmh: 12,
    predictedTotalSeconds: 3127.397282523364,
    predictedLabel: '0:52:07',
    adjustedPaceSecPerKm: 312.7397282523364,
    level: 'beginner' as const,
    levelLabel: 'Beginner',
  },
  prose:
    'A 5 km race in 0:25:00 is a 5:00/km beginner pace at 12 km/h; Riegel predicts about 0:52:07 for 10 km.',
} as const;
