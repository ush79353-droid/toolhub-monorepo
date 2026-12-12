/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Karvonen target heart rate at moderate intensity',
  inputs: {
    ageYears: '30',
    restingBpm: '70',
    zone: 'moderate' as const,
    intensityPercent: '55',
  },
  outputs: {
    ageYears: 30,
    restingBpm: 70,
    maxHr: 190,
    reserve: 120,
    intensityFraction: 0.55,
    targetBpm: 136,
    targetBpmRounded: 136,
    zoneLabel: 'Moderate (50–60%)',
    zoneRangeLabel: '50–60%',
    interpretation:
      'At 55% intensity (Karvonen), estimated target heart rate is 136 bpm (maxHR 190, reserve 120).',
  },
  prose:
    'For a 30-year-old with a resting heart rate of 70 bpm at 55% moderate intensity, the Karvonen target heart rate is 136 bpm (maxHR 190, reserve 120).',
} as const;
