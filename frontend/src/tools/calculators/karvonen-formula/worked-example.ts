/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Karvonen target HR from resting, maximum, and intensity',
  inputs: {
    restingHrText: '60',
    knowMaxHr: 'yes' as const,
    maximumHrText: '180',
    ageText: '',
    intensityText: '70',
  },
  outputs: {
    targetHrBpm: 144,
    heartRateReserveBpm: 120,
    maximumHrBpm: 180,
    formattedTargetHr: '144',
    formattedReserve: '120',
    formattedMaximumHr: '180',
  },
  prose:
    'With resting HR 60 bpm, maximum HR 180 bpm, and 70% intensity, heart rate reserve is 120 bpm and the Karvonen target heart rate is 144 bpm.',
} as const;
